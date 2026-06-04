import "dotenv/config";

import postgres, { type Sql } from "postgres";

const REQUIRED_ENV = "DATABASE_URL";

const requiredColumns = [
  "company_name",
  "normalized_company_name",
  "job_title",
  "normalized_job_title",
  "location",
  "normalized_location",
  "employment_type",
  "remote_policy",
  "years_at_company",
  "total_years_experience",
  "official_hours_per_day",
  "actual_hours_per_day",
  "overtime_frequency",
  "monthly_base_salary",
  "annual_bonus",
  "annual_stock",
  "other_cash_bonus",
  "annual_total_comp",
  "currency",
];

const validValues = [
  "Verification Corp",
  "verification corp",
  "Software Engineer",
  "software engineer",
  "Taipei",
  "taipei",
  "full_time",
  "hybrid",
  1.5,
  3.0,
  8.0,
  9.0,
  "sometimes",
  100000,
  200000,
  300000,
  0,
  1700000,
  "TWD",
];

type PostgresConstraintError = Error & {
  constraint_name?: string;
};

type InsertValue = string | number;

const toInsertRow = (
  columns: string[],
  values: InsertValue[],
): Record<string, InsertValue> => {
  if (columns.length !== values.length) {
    throw new Error(
      `Column/value length mismatch: ${columns.length} columns, ${values.length} values`,
    );
  }

  return Object.fromEntries(
    columns.map((column, index) => [column, values[index]]),
  ) as Record<string, InsertValue>;
};

const buildInsertSql = (
  sql: Sql,
  columns: string[],
  values: InsertValue[],
) => sql`
  insert into public.salary_entries ${sql(toInsertRow(columns, values), columns)}
`;

const assertRejectedByConstraint = async (
  sql: Sql,
  label: string,
  values: InsertValue[],
  columns = requiredColumns,
) => {
  await sql`savepoint invalid_case`;

  try {
    await buildInsertSql(sql, columns, values);
  } catch (error) {
    await sql`rollback to savepoint invalid_case`;

    const constraintName =
      (error as PostgresConstraintError).constraint_name ??
      "constraint violation";
    console.log(`ok: ${label} rejected (${constraintName})`);
    return;
  }

  await sql`rollback to savepoint invalid_case`;
  throw new Error(`Expected ${label} to be rejected`);
};

const main = async () => {
  if (!process.env[REQUIRED_ENV]) {
    throw new Error(
      `${REQUIRED_ENV} is not set. Add it to backend/.env first.`,
    );
  }

  const sql = postgres(process.env[REQUIRED_ENV], { max: 1 });

  try {
    await sql`begin`;

    const [created] = await sql`
      insert into public.salary_entries ${sql(
        toInsertRow(requiredColumns, validValues),
        requiredColumns,
      )}
      returning id, company_name, normalized_company_name
    `;

    console.log(`ok: valid insert returned id ${created.id}`);
    console.log(
      `ok: display value "${created.company_name}" and lookup value "${created.normalized_company_name}" persisted`,
    );

    await assertRejectedByConstraint(sql, "blank company_name", [
      "   ",
      ...validValues.slice(1),
    ]);

    await assertRejectedByConstraint(sql, "too precise years_at_company", [
      ...validValues.slice(0, 8),
      1.25,
      ...validValues.slice(9),
    ]);

    await assertRejectedByConstraint(
      sql,
      "out-of-range stress_level",
      [...validValues, 6],
      [...requiredColumns, "stress_level"],
    );

    await sql`rollback`;
    console.log("ok: transaction rolled back; no verification rows were kept");
  } catch (error) {
    try {
      await sql`rollback`;
    } catch {
      // Ignore rollback failures so the original verification error is reported.
    }

    throw error;
  } finally {
    await sql.end();
  }
};

main().catch((error: Error) => {
  console.error(`verification failed: ${error.message}`);
  process.exit(1);
});
