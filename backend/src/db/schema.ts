import { sql } from "drizzle-orm";
import {
  check,
  index,
  integer,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const employmentTypeEnum = pgEnum("employment_type", [
  "full_time",
  "part_time",
  "contract",
  "intern",
]);
export const remotePolicyEnum = pgEnum("remote_policy", [
  "onsite",
  "hybrid",
  "remote",
]);
export const overtimeFrequencyEnum = pgEnum("overtime_frequency", [
  "rare",
  "sometimes",
  "often",
  "always",
]);
export const currencyEnum = pgEnum("currency", [
  "TWD",
  "USD",
  "JPY",
  "EUR",
  "GBP",
  "CNY",
]);

export const salaryEntries = pgTable(
  "salary_entries",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    companyName: text("company_name").notNull(),
    normalizedCompanyName: text("normalized_company_name").notNull(),
    jobTitle: text("job_title").notNull(),
    normalizedJobTitle: text("normalized_job_title").notNull(),
    jobLevel: text("job_level"),
    industry: text("industry"),
    location: text("location").notNull(),
    normalizedLocation: text("normalized_location").notNull(),
    employmentType: employmentTypeEnum("employment_type").notNull(),
    remotePolicy: remotePolicyEnum("remote_policy").notNull(),
    yearsAtCompany: numeric("years_at_company").notNull(),
    totalYearsExperience: numeric("total_years_experience").notNull(),
    salaryMonths: numeric("salary_months"),
    officialHoursPerDay: numeric("official_hours_per_day").notNull(),
    actualHoursPerDay: numeric("actual_hours_per_day").notNull(),
    overtimeFrequency: overtimeFrequencyEnum("overtime_frequency").notNull(),
    monthlyBaseSalary: integer("monthly_base_salary").notNull(),
    annualBonus: integer("annual_bonus").notNull(),
    annualStock: integer("annual_stock").notNull(),
    otherCashBonus: integer("other_cash_bonus").notNull(),
    annualTotalComp: integer("annual_total_comp").notNull(),
    currency: currencyEnum("currency").notNull(),
    stressLevel: integer("stress_level"),
    workLifeBalance: integer("work_life_balance"),
    growthOpportunity: integer("growth_opportunity"),
    autonomyLevel: integer("autonomy_level"),
    communicationQuality: integer("communication_quality"),
    educationLevel: text("education_level"),
    managementScope: text("management_scope"),
    notes: text("notes"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
  },
  (table) => [
    index("salary_entries_company_lookup_idx").on(table.normalizedCompanyName),
    index("salary_entries_title_lookup_idx").on(table.normalizedJobTitle),
    index("salary_entries_location_lookup_idx").on(table.normalizedLocation),
    index("salary_entries_industry_idx").on(table.industry),
    index("salary_entries_total_comp_idx").on(table.annualTotalComp),
    index("salary_entries_years_at_company_idx").on(table.yearsAtCompany),
    index("salary_entries_remote_policy_idx").on(table.remotePolicy),
    index("salary_entries_created_at_idx").on(table.createdAt),
    index("salary_entries_deleted_at_idx").on(table.deletedAt),
    check(
      "salary_entries_company_name_text",
      sql`length(btrim(${table.companyName})) between 1 and 120`,
    ),
    check(
      "salary_entries_normalized_company_name_text",
      sql`length(btrim(${table.normalizedCompanyName})) between 1 and 120`,
    ),
    check(
      "salary_entries_job_title_text",
      sql`length(btrim(${table.jobTitle})) between 1 and 120`,
    ),
    check(
      "salary_entries_normalized_job_title_text",
      sql`length(btrim(${table.normalizedJobTitle})) between 1 and 120`,
    ),
    check(
      "salary_entries_job_level_text",
      sql`${table.jobLevel} is null or length(btrim(${table.jobLevel})) between 1 and 80`,
    ),
    check(
      "salary_entries_industry_text",
      sql`${table.industry} is null or length(btrim(${table.industry})) between 1 and 80`,
    ),
    check(
      "salary_entries_location_text",
      sql`length(btrim(${table.location})) between 1 and 120`,
    ),
    check(
      "salary_entries_normalized_location_text",
      sql`length(btrim(${table.normalizedLocation})) between 1 and 120`,
    ),
    check(
      "salary_entries_education_level_text",
      sql`${table.educationLevel} is null or length(btrim(${table.educationLevel})) between 1 and 120`,
    ),
    check(
      "salary_entries_management_scope_text",
      sql`${table.managementScope} is null or length(btrim(${table.managementScope})) between 1 and 120`,
    ),
    check(
      "salary_entries_notes_text",
      sql`${table.notes} is null or length(btrim(${table.notes})) between 1 and 1000`,
    ),
    check(
      "salary_entries_deleted_at_order",
      sql`${table.deletedAt} is null or ${table.deletedAt} >= ${table.createdAt}`,
    ),
    check(
      "salary_entries_years_at_company_range",
      sql`${table.yearsAtCompany} >= 0 and ${table.yearsAtCompany} <= 99.9 and ${table.yearsAtCompany} = round(${table.yearsAtCompany}, 1)`,
    ),
    check(
      "salary_entries_total_years_experience_range",
      sql`${table.totalYearsExperience} >= 0 and ${table.totalYearsExperience} <= 99.9 and ${table.totalYearsExperience} = round(${table.totalYearsExperience}, 1)`,
    ),
    check(
      "salary_entries_salary_months_range",
      sql`${table.salaryMonths} is null or (${table.salaryMonths} >= 0 and ${table.salaryMonths} <= 36 and ${table.salaryMonths} = round(${table.salaryMonths}, 1))`,
    ),
    check(
      "salary_entries_official_hours_per_day_range",
      sql`${table.officialHoursPerDay} >= 0 and ${table.officialHoursPerDay} <= 24 and ${table.officialHoursPerDay} = round(${table.officialHoursPerDay}, 1)`,
    ),
    check(
      "salary_entries_actual_hours_per_day_range",
      sql`${table.actualHoursPerDay} >= 0 and ${table.actualHoursPerDay} <= 24 and ${table.actualHoursPerDay} = round(${table.actualHoursPerDay}, 1)`,
    ),
    check(
      "salary_entries_monthly_base_salary_range",
      sql`${table.monthlyBaseSalary} >= 0 and ${table.monthlyBaseSalary} <= 2000000000`,
    ),
    check(
      "salary_entries_annual_bonus_range",
      sql`${table.annualBonus} >= 0 and ${table.annualBonus} <= 2000000000`,
    ),
    check(
      "salary_entries_annual_stock_range",
      sql`${table.annualStock} >= 0 and ${table.annualStock} <= 2000000000`,
    ),
    check(
      "salary_entries_other_cash_bonus_range",
      sql`${table.otherCashBonus} >= 0 and ${table.otherCashBonus} <= 2000000000`,
    ),
    check(
      "salary_entries_annual_total_comp_range",
      sql`${table.annualTotalComp} >= 0 and ${table.annualTotalComp} <= 2000000000`,
    ),
    check(
      "salary_entries_stress_level_range",
      sql`${table.stressLevel} is null or ${table.stressLevel} between 1 and 5`,
    ),
    check(
      "salary_entries_work_life_balance_range",
      sql`${table.workLifeBalance} is null or ${table.workLifeBalance} between 1 and 5`,
    ),
    check(
      "salary_entries_growth_opportunity_range",
      sql`${table.growthOpportunity} is null or ${table.growthOpportunity} between 1 and 5`,
    ),
    check(
      "salary_entries_autonomy_level_range",
      sql`${table.autonomyLevel} is null or ${table.autonomyLevel} between 1 and 5`,
    ),
    check(
      "salary_entries_communication_quality_range",
      sql`${table.communicationQuality} is null or ${table.communicationQuality} between 1 and 5`,
    ),
  ],
);
