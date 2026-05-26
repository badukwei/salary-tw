Date: 2026-05-26

# Step 2 - Backend Data Model and DB Foundation Design

## Overview

This step defines the backend data model foundation for Salary TW.

It establishes:

- the full first-version `salary_entries` schema
- PostgreSQL enums for constrained fields
- normalized lookup fields for future search and autocomplete
- lifecycle fields for record timestamps and soft deletion
- Drizzle configuration and database module wiring
- shared normalization helpers
- shared pagination/query DTO foundation

This step does not implement submission endpoints, browse endpoints, frontend form logic, or summary queries.

## Goals

- Define the first-version backend schema in one pass so later steps do not need repeated schema churn
- Keep schema choices aligned with the earlier project-level design decisions
- Prepare the backend foundation for submission, browse, filtering, autocomplete, and future soft delete behavior
- Keep data access centralized through Drizzle and `DbModule`

## Non-Goals

- Controller or service CRUD logic
- Submission API implementation
- Frontend form or page work
- Turnstile verification
- Summary stats query implementation

## Main Table

The backend foundation for v1 uses a single main table:

- `salary_entries`

No company table, title dictionary table, or other lookup table is introduced in this step.

## Schema Scope

This step defines the full first-version schema rather than a partial placeholder schema.

### Core Work Fields

- `company_name`
- `job_title`
- `job_level` nullable
- `industry` nullable
- `location`
- `employment_type`
- `remote_policy`

### Normalized Lookup Fields

- `normalized_company_name`
- `normalized_job_title`
- `normalized_location`

These exist to support later browse filters and autocomplete behavior.

### Experience and Workload Fields

- `years_at_company`
- `total_years_experience`
- `salary_months` nullable
- `official_hours_per_day`
- `actual_hours_per_day`
- `overtime_frequency`

### Compensation Fields

- `monthly_base_salary`
- `annual_bonus`
- `annual_stock`
- `other_cash_bonus`
- `annual_total_comp`
- `currency`

### Subjective Metrics

All nullable:

- `stress_level`
- `work_life_balance`
- `growth_opportunity`
- `autonomy_level`
- `communication_quality`

### Additional Optional Fields

- `education_level` nullable
- `management_scope` nullable
- `notes` nullable

### Lifecycle Fields

- `created_at`
- `updated_at`
- `deleted_at` nullable

`deleted_at` is included now even though delete flows are not yet implemented.

## Type Strategy

### Integer Fields

Use `integer` for currency-denominated numeric amounts:

- `monthly_base_salary`
- `annual_bonus`
- `annual_stock`
- `other_cash_bonus`
- `annual_total_comp`

### Numeric Fields

Use `numeric` for values that may contain fractional increments:

- `years_at_company`
- `total_years_experience`
- `salary_months`
- `official_hours_per_day`
- `actual_hours_per_day`

The intent is to support values such as `2.5` years or `8.5` hours.

### Enum Fields

Use PostgreSQL enums for:

- `employment_type`
- `remote_policy`
- `overtime_frequency`
- `currency`

This step prefers DB-level constraints instead of loose text columns for those fields.

## Index Strategy

This step adds only the indexes that are already clearly justified by upcoming browse and autocomplete work.

### Required Indexes

- `normalized_company_name`
- `normalized_job_title`
- `normalized_location`
- `industry`
- `annual_total_comp`
- `years_at_company`
- `remote_policy`
- `created_at`
- `deleted_at`

The goal is to support known access paths without prematurely indexing every column.

## Drizzle Foundation

This step also establishes:

- `drizzle.config.ts`
- `src/db/schema.ts`
- `src/db/db.module.ts`

The database module should remain the single backend integration point for Drizzle access, consistent with the `spots-list` direction.

## Shared Backend Foundation

### Normalization Helpers

This step adds shared normalization helpers for:

- trimming
- collapsing repeated whitespace
- producing normalized lookup strings

These helpers exist so later steps do not duplicate normalization logic in services or DTOs.

### Shared DTO Base

This step adds shared pagination/query DTO infrastructure only.

It does not define the full submission DTO yet, because that belongs to Step 3.

## Completion Criteria

Step 2 is complete when all of the following are true:

- `salary_entries` schema is fully defined in Drizzle
- enum fields are represented as PostgreSQL enums
- normalized lookup fields exist in schema
- lifecycle fields exist in schema
- required indexes are defined
- `DbModule` is ready for later service injection
- shared normalization helpers exist
- shared pagination/query DTO base exists

## Notes

- This step intentionally stops before API implementation.
- If work starts adding create/list endpoints, it has moved into Step 3 or later.
- If later product decisions change the set of supported enums or optional fields, that should be discussed as a new step update before implementation changes.
