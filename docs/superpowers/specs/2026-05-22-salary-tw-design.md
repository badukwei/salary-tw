Date: 2026-05-22

# Salary TW - Design Spec

## Overview

Salary TW is a public, anonymous salary-sharing site for people in Taiwan.
Users can submit one salary report at a time without creating an account.
Anyone can browse and filter shared data.

The first version prioritizes:

- Anonymous submission
- Fast public browsing
- Useful compensation detail
- Basic anti-abuse protection
- A project structure similar to `spots-list`

The product shape is closer to a data browser like ExitBase than a forum or content site.

## Goals

- Let users submit a salary report in a few minutes
- Let visitors search by company, role, location, compensation, work style, and work conditions
- Show useful aggregate statistics at the top of the browse page
- Keep the system simple enough to ship quickly using the same engineering patterns as `spots-list`

## Non-Goals

- User accounts or authentication
- Editing or deleting a submission after creation
- Company profile pages in v1
- Email notifications
- Manual moderation workflow
- Suggestion dictionary tables or alias management
- Fuzzy privacy masking of submitted values

## Architecture

```text
/frontend         -> React + Vite SPA
/backend          -> NestJS REST API
/backend/src/db   -> Drizzle ORM + PostgreSQL
```

- Frontend and backend remain separated
- Frontend calls backend REST APIs only
- Database access happens only through the backend
- The codebase and development flow should stay close to `spots-list`

## Product Structure

### Pages

#### `/`

Primary browse page.

Contains:

- Hero section with short product explanation
- Primary CTA to share salary data
- Filter panel
- Summary statistics cards
- Salary entry result cards

#### `/share`

Anonymous submission page.

Contains:

- Full salary report form
- Field validation
- Autocomplete suggestions
- Cloudflare Turnstile verification
- Success state after submit

No edit token is issued in v1.

#### `/entries/:id`

Single entry detail page.

Contains the full report with all public fields, while the browse page cards show only a summary.

## Browse Experience

The first version should behave like a searchable public dataset.

### Filter Inputs

- Keyword
- Company
- Industry
- Job title
- Job level
- Location
- Currency
- Employment type
- Remote policy
- Years at company range
- Total years of experience range
- Monthly base salary range
- Annual total compensation range
- Actual work hours range
- Overtime frequency

### Summary Statistics

The top of the browse page should show at least:

- Total report count
- Median monthly base salary
- Median annual total compensation
- Median years at company
- Median actual work hours per day
- Remote ratio

### Result Cards

Each card should show the most decision-useful fields at a glance:

- Company name
- Job title
- Job level if present
- Location
- Employment type
- Remote policy
- Years at company
- Total years of experience
- Monthly base salary
- Annual total compensation
- Bonus and stock summary
- Official hours per day
- Actual hours per day
- Overtime frequency
- Selected subjective metrics when present
- Created date

## Submission Model

The system uses one submission per work experience report.

Each report is stored as a row in a single main table:

- `salary_entries`

This avoids introducing company-centric or job-centric modeling in v1.

## Data Model

### Main Table: `salary_entries`

#### Work Information

- `id`
- `company_name`
- `normalized_company_name`
- `job_title`
- `normalized_job_title`
- `job_level` nullable
- `employment_type`
- `industry` nullable
- `location`
- `normalized_location`
- `remote_policy`
- `years_at_company`
- `total_years_experience`

#### Compensation

- `monthly_base_salary`
- `annual_bonus`
- `annual_stock`
- `other_cash_bonus`
- `annual_total_comp`
- `currency` required
- `salary_months` nullable

#### Workload and Conditions

- `official_hours_per_day`
- `actual_hours_per_day`
- `overtime_frequency`

#### Subjective Metrics

All nullable, integer scale `1-5`:

- `stress_level`
- `work_life_balance`
- `growth_opportunity`
- `autonomy_level`
- `communication_quality`

#### Optional Additional Fields

- `education_level` nullable
- `management_scope` nullable
- `notes` nullable

#### System Fields

- `created_at`
- `updated_at`

Soft delete is not required in v1.

## Data Normalization

The first version uses lightweight normalization only.

### Normalize These Fields

- `company_name`
- `job_title`
- `location`

### Normalization Rules

- Trim leading and trailing whitespace
- Collapse repeated internal whitespace
- Store a normalized comparison value for search and autocomplete
- Do not build synonym or alias mapping
- Do not auto-merge values like `TSMC` and `台積電`

## API Design

### Salary Entries

- `GET /salary-entries`
  - List entries
  - Supports filters, sorting, and pagination

- `GET /salary-entries/:id`
  - Get entry detail

- `POST /salary-entries`
  - Create a new anonymous entry
  - Requires Turnstile verification

- `GET /salary-entries/stats/summary`
  - Returns browse-page aggregate metrics

### Suggestions

- `GET /suggestions/companies?q=`
- `GET /suggestions/job-titles?q=`
- `GET /suggestions/job-levels?q=`
- `GET /suggestions/locations?q=`

Suggestion APIs return the top `10-20` distinct matches only.

In v1, suggestions are queried directly from `salary_entries`, not from separate dictionary tables.

## Backend Structure

The backend should mirror the clarity of `spots-list`.

```text
backend/
  src/
    salary-entries/
      salary-entries.module.ts
      salary-entries.controller.ts
      salary-entries.service.ts
      dto/
    suggestions/
      suggestions.module.ts
      suggestions.controller.ts
      suggestions.service.ts
    common/
      dto/
      guards/
      turnstile/
    db/
      db.module.ts
      schema.ts
    main.ts
```

### Module Responsibilities

- `salary-entries/`
  - create, list, detail, summary stats
- `suggestions/`
  - autocomplete endpoints
- `common/`
  - shared DTOs, pagination rules, throttling helpers, Turnstile support
- `db/`
  - Drizzle provider and schema definitions

## Frontend Structure

The frontend should preserve the `spots-list` split between pages, components, hooks, schemas, and API helpers.

```text
frontend/
  src/
    pages/
      BrowsePage.tsx
      SharePage.tsx
      EntryDetailPage.tsx
    components/
      FilterPanel.tsx
      SummaryStats.tsx
      SalaryEntryCard.tsx
      SalaryShareForm.tsx
    hooks/
      useSalaryEntries.ts
      useSummaryStats.ts
      useSuggestions.ts
    lib/
      api.ts
    schemas/
      salary-entry.ts
    types/
      index.ts
```

## Security and Anti-Abuse

The site is anonymous and public, so v1 needs a practical baseline against spam and expensive traffic.

### Required Protections

- `helmet`
- Strict `CORS`
- DTO validation for all body and query input
- Rate limiting with `@nestjs/throttler`
- Cloudflare Turnstile on submission
- Pagination limits
- Query whitelist behavior
- DB indexes for common browse and suggestion paths

### Rate Limit Strategy

Different routes should have different limits:

- `POST /salary-entries`
  - strict rate limit
- `GET /suggestions/*`
  - strict enough to prevent scraping and abuse
- `GET /salary-entries`
  - moderate rate limit for normal browsing

Exact thresholds can be defined during implementation, but route-level separation is required.

### Query Constraints

- Fixed page-size upper bound
- Fixed suggestion result upper bound
- Only approved filter keys are accepted
- No arbitrary free-form server-side query builder

## Database Indexing

At minimum, add indexes around the most common browse and suggestion fields:

- `created_at`
- `normalized_company_name`
- `normalized_job_title`
- `normalized_location`
- `industry`
- `annual_total_comp`
- `years_at_company`
- `remote_policy`

Additional indexes can be added after real query patterns appear.

## Validation Rules

The first version should validate these categories strictly:

- Required strings must be non-empty after normalization
- Numeric compensation fields must be non-negative
- `currency` must be one of the supported currency codes
- Subjective metrics must be integers from `1` to `5`
- Work hours must be positive and realistic
- Enumerated fields like `employment_type`, `remote_policy`, and `overtime_frequency` must be restricted to allowed values

## UX Rules

- The share form should work well on mobile
- Submission should feel short and structured, not essay-like
- Autocomplete should help but never block free-form input
- Currency should be an explicit user-selectable field in the form, with `TWD` as the default
- Public values are displayed as submitted, without rounding or masking in v1
- Error messages should be user-readable and should not leak internal details

## Future Evolution

This design intentionally leaves room for later upgrades without complicating v1.

Possible future directions:

- Company pages
- Alias mapping and data cleanup workflows
- Edit tokens
- Reporting or moderation tools
- Richer aggregates and rankings
- Saved searches or notifications

## Open Implementation Notes

- Supported currencies should start with a small controlled list, with `TWD` as the default in the UI
- The first version should stay focused on browse plus submit, not expand into editorial content
- If traffic grows, suggestion APIs are the first likely candidate for moving from main-table distinct queries to lightweight dictionary tables
