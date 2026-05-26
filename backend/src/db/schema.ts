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
