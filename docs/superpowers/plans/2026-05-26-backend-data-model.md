# Backend Data Model and DB Foundation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the backend data model foundation for Salary TW by defining the full `salary_entries` schema, DB enums, Drizzle wiring, normalization helpers, and shared pagination/query DTOs.

**Architecture:** Keep a single-table v1 backend model centered on `salary_entries`, accessed only through a global Drizzle-backed `DbModule`. Add only the schema and shared backend primitives needed by later API steps, without implementing feature endpoints yet.

**Tech Stack:** NestJS, Drizzle ORM, postgres-js, PostgreSQL enums, TypeScript, class-validator, class-transformer

---

## File Map

```text
backend/
  drizzle.config.ts
  src/
    app.module.ts
    db/
      db.module.ts
      schema.ts
    common/
      dto/
        pagination.dto.ts
      normalization/
        normalize-string.ts
        normalize-string.spec.ts
```

---

## Task 1: Add Shared Normalization Helper

**Files:**
- Create: `backend/src/common/normalization/normalize-string.ts`
- Create: `backend/src/common/normalization/normalize-string.spec.ts`

- [ ] **Step 1: Write the failing normalization test**

```ts
// /Users/linwgpeter/dev/side-projects/salary-tw/backend/src/common/normalization/normalize-string.spec.ts
import { normalizeDisplayString, normalizeLookupString } from './normalize-string';

describe('normalize string helpers', () => {
  it('trims and collapses whitespace for display', () => {
    expect(normalizeDisplayString('  TSMC   Senior   Engineer  ')).toBe('TSMC Senior Engineer');
  });

  it('produces a lowercase lookup value', () => {
    expect(normalizeLookupString('  NeW  YoRk ')).toBe('new york');
  });
});
```

- [ ] **Step 2: Run the failing normalization test**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw/backend
pnpm test -- --runInBand src/common/normalization/normalize-string.spec.ts
```

Expected: FAIL because `normalize-string.ts` does not exist.

- [ ] **Step 3: Implement the normalization helper**

```ts
// /Users/linwgpeter/dev/side-projects/salary-tw/backend/src/common/normalization/normalize-string.ts
const collapseWhitespace = (value: string) => value.trim().replace(/\s+/g, ' ');

export const normalizeDisplayString = (value: string) => collapseWhitespace(value);

export const normalizeLookupString = (value: string) => collapseWhitespace(value).toLowerCase();
```

- [ ] **Step 4: Run the normalization test again**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw/backend
pnpm test -- --runInBand src/common/normalization/normalize-string.spec.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
git add backend/src/common/normalization
git commit -m "feat: add backend normalization helpers"
```

---

## Task 2: Add Shared Pagination DTO Base

**Files:**
- Create: `backend/src/common/dto/pagination.dto.ts`

- [ ] **Step 1: Create the shared pagination DTO**

```ts
// /Users/linwgpeter/dev/side-projects/salary-tw/backend/src/common/dto/pagination.dto.ts
import { Transform } from 'class-transformer';
import { IsInt, Max, Min } from 'class-validator';

export class PaginationDto {
  @Transform(({ value }) => Number(value ?? 1))
  @IsInt()
  @Min(1)
  page = 1;

  @Transform(({ value }) => Number(value ?? 20))
  @IsInt()
  @Min(1)
  @Max(50)
  limit = 20;
}
```

- [ ] **Step 2: Typecheck the backend**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
pnpm --filter backend exec tsc --noEmit --incremental false -p tsconfig.json
```

Expected: PASS.

- [ ] **Step 3: Commit**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
git add backend/src/common/dto/pagination.dto.ts
git commit -m "feat: add shared pagination dto"
```

---

## Task 3: Define `salary_entries` Schema and Enums

**Files:**
- Create: `backend/src/db/schema.ts`

- [ ] **Step 1: Create the Drizzle schema**

```ts
// /Users/linwgpeter/dev/side-projects/salary-tw/backend/src/db/schema.ts
import { index, integer, numeric, pgEnum, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

export const employmentTypeEnum = pgEnum('employment_type', ['full_time', 'part_time', 'contract', 'intern']);
export const remotePolicyEnum = pgEnum('remote_policy', ['onsite', 'hybrid', 'remote']);
export const overtimeFrequencyEnum = pgEnum('overtime_frequency', ['rare', 'sometimes', 'often', 'always']);
export const currencyEnum = pgEnum('currency', ['TWD', 'USD', 'JPY', 'EUR', 'GBP', 'CNY']);

export const salaryEntries = pgTable(
  'salary_entries',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    companyName: text('company_name').notNull(),
    normalizedCompanyName: text('normalized_company_name').notNull(),
    jobTitle: text('job_title').notNull(),
    normalizedJobTitle: text('normalized_job_title').notNull(),
    jobLevel: text('job_level'),
    industry: text('industry'),
    location: text('location').notNull(),
    normalizedLocation: text('normalized_location').notNull(),
    employmentType: employmentTypeEnum('employment_type').notNull(),
    remotePolicy: remotePolicyEnum('remote_policy').notNull(),
    yearsAtCompany: numeric('years_at_company', { precision: 4, scale: 1 }).notNull(),
    totalYearsExperience: numeric('total_years_experience', { precision: 4, scale: 1 }).notNull(),
    salaryMonths: numeric('salary_months', { precision: 4, scale: 1 }),
    officialHoursPerDay: numeric('official_hours_per_day', { precision: 3, scale: 1 }).notNull(),
    actualHoursPerDay: numeric('actual_hours_per_day', { precision: 3, scale: 1 }).notNull(),
    overtimeFrequency: overtimeFrequencyEnum('overtime_frequency').notNull(),
    monthlyBaseSalary: integer('monthly_base_salary').notNull(),
    annualBonus: integer('annual_bonus').notNull(),
    annualStock: integer('annual_stock').notNull(),
    otherCashBonus: integer('other_cash_bonus').notNull(),
    annualTotalComp: integer('annual_total_comp').notNull(),
    currency: currencyEnum('currency').notNull(),
    stressLevel: integer('stress_level'),
    workLifeBalance: integer('work_life_balance'),
    growthOpportunity: integer('growth_opportunity'),
    autonomyLevel: integer('autonomy_level'),
    communicationQuality: integer('communication_quality'),
    educationLevel: text('education_level'),
    managementScope: text('management_scope'),
    notes: text('notes'),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
    deletedAt: timestamp('deleted_at', { withTimezone: true }),
  },
  (table) => [
    index('salary_entries_company_lookup_idx').on(table.normalizedCompanyName),
    index('salary_entries_title_lookup_idx').on(table.normalizedJobTitle),
    index('salary_entries_location_lookup_idx').on(table.normalizedLocation),
    index('salary_entries_industry_idx').on(table.industry),
    index('salary_entries_total_comp_idx').on(table.annualTotalComp),
    index('salary_entries_years_at_company_idx').on(table.yearsAtCompany),
    index('salary_entries_remote_policy_idx').on(table.remotePolicy),
    index('salary_entries_created_at_idx').on(table.createdAt),
    index('salary_entries_deleted_at_idx').on(table.deletedAt),
  ],
);
```

- [ ] **Step 2: Typecheck the backend**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
pnpm --filter backend exec tsc --noEmit --incremental false -p tsconfig.json
```

Expected: PASS.

- [ ] **Step 3: Commit**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
git add backend/src/db/schema.ts
git commit -m "feat: define salary entries schema"
```

---

## Task 4: Add Drizzle Config and `DbModule`

**Files:**
- Create: `backend/drizzle.config.ts`
- Create: `backend/src/db/db.module.ts`
- Modify: `backend/src/app.module.ts`

- [ ] **Step 1: Create Drizzle config**

```ts
// /Users/linwgpeter/dev/side-projects/salary-tw/backend/drizzle.config.ts
import type { Config } from 'drizzle-kit';
import 'dotenv/config';

export default {
  schema: './src/db/schema.ts',
  out: './drizzle',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
} satisfies Config;
```

- [ ] **Step 2: Create the global `DbModule`**

```ts
// /Users/linwgpeter/dev/side-projects/salary-tw/backend/src/db/db.module.ts
import { Global, Module } from '@nestjs/common';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import 'dotenv/config';
import * as schema from './schema';

export const DATABASE = 'DATABASE';
export type DrizzleDb = ReturnType<typeof drizzle<typeof schema>>;

@Global()
@Module({
  providers: [
    {
      provide: DATABASE,
      useFactory: () => {
        const client = postgres(process.env.DATABASE_URL!);
        return drizzle(client, { schema });
      },
    },
  ],
  exports: [DATABASE],
})
export class DbModule {}
```

- [ ] **Step 3: Register `DbModule` in the app module**

```ts
// /Users/linwgpeter/dev/side-projects/salary-tw/backend/src/app.module.ts
import { Module } from '@nestjs/common';
import { DbModule } from './db/db.module';

@Module({
  imports: [DbModule],
})
export class AppModule {}
```

- [ ] **Step 4: Typecheck the backend**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
pnpm --filter backend exec tsc --noEmit --incremental false -p tsconfig.json
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
git add backend/drizzle.config.ts backend/src/db/db.module.ts backend/src/app.module.ts
git commit -m "feat: add drizzle config and db module"
```

---

## Task 5: Verify Schema Foundation and Update Progress

**Files:**
- Modify: `docs/project/PROGRESS.md`

- [ ] **Step 1: Run the normalization test and backend typecheck together**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw/backend
pnpm test -- --runInBand src/common/normalization/normalize-string.spec.ts
cd /Users/linwgpeter/dev/side-projects/salary-tw
pnpm --filter backend exec tsc --noEmit --incremental false -p tsconfig.json
```

Expected: both commands pass.

- [ ] **Step 2: Mark Step 2 complete in progress tracking**

Update:

```md
- [x] Step 2: Backend data model and DB foundation
```

and check off the Step 2 task list entries that were completed.

- [ ] **Step 3: Commit**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
git add docs/project/PROGRESS.md
git commit -m "chore: complete backend data model step"
```
