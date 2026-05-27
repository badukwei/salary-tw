Date: 2026-05-27

# Step 3 - Salary Entry Submission API Design

## Overview

This step defines the first-version backend submission API for Salary TW.

It establishes:

- the request contract for `POST /salary-entries`
- DTO validation rules for the full first-version submission payload
- the create service flow for normalization and persistence
- the public response shape for successful creation
- the error-handling boundary for validation and persistence failures

This step does not include browse/list APIs, summary stats, autocomplete, Turnstile integration, or frontend form implementation.

## Goals

- Define a complete first-version create contract in one pass
- Ensure data is validated before it reaches persistence logic
- Normalize user-entered search-critical strings consistently
- Return a clean public response without internal lookup fields
- Keep the write path simple before anti-abuse controls are added later

## Non-Goals

- Turnstile verification
- Rate limiting
- Query/pagination limits
- Browse/list endpoints
- Summary stats endpoint
- Frontend form logic

## Endpoint

### `POST /salary-entries`

This endpoint creates one anonymous salary entry.

It accepts the first-version submission payload and returns a sanitized representation of the created record.

## Request Contract

This step defines the full first-version submission DTO, not a partial DTO.

### Required Fields

- `companyName`
- `jobTitle`
- `employmentType`
- `location`
- `remotePolicy`
- `yearsAtCompany`
- `totalYearsExperience`
- `monthlyBaseSalary`
- `annualBonus`
- `annualStock`
- `otherCashBonus`
- `annualTotalComp`
- `currency`
- `officialHoursPerDay`
- `actualHoursPerDay`
- `overtimeFrequency`

### Optional Fields

- `jobLevel`
- `industry`
- `salaryMonths`
- `stressLevel`
- `workLifeBalance`
- `growthOpportunity`
- `autonomyLevel`
- `communicationQuality`
- `educationLevel`
- `managementScope`
- `notes`

## Validation Rules

Validation belongs in the DTO layer for this step.

### String Validation

- required strings must be non-empty
- optional strings remain optional

### Enum Validation

DTO validation should enforce allowed values for:

- `employmentType`
- `remotePolicy`
- `overtimeFrequency`
- `currency`

### Numeric Validation

- salary amount fields must be non-negative integers
- fractional experience and hours fields must be non-negative numbers
- subjective metrics must be integers in the range `1-5`

### Scope Boundary

This step prefers strict input validation at the API boundary rather than letting invalid values leak into service logic.

## Create Service Flow

The service flow for `POST /salary-entries` should be:

1. receive validated DTO
2. normalize display strings for user-visible fields
3. generate normalized lookup values
4. convert all missing optional fields to explicit `null`
5. write the row through Drizzle
6. return a sanitized public response

## Normalization Behavior

Before insert, the service should normalize:

- `companyName`
- `jobTitle`
- `location`

Behavior:

- trim leading/trailing whitespace
- collapse repeated internal whitespace
- preserve the normalized display version for public columns
- derive lowercase lookup-safe values for `normalized_*` columns

## Optional Field Handling

Optional fields should be normalized into explicit `null` values before insert rather than leaving them as mixed `undefined`/missing values.

This keeps DB state and response mapping consistent.

## Lifecycle Field Behavior

- `deleted_at` should not be explicitly set by the create service
- `created_at` and `updated_at` should be produced by schema defaults

## Success Response

On success, the endpoint should return:

- the created public entry fields
- system fields that are safe and useful for the client, such as `id`, `createdAt`, and `updatedAt`

It should not return:

- `normalizedCompanyName`
- `normalizedJobTitle`
- `normalizedLocation`
- internal DB implementation details

## Error Handling

### Validation Errors

- invalid request payloads should return `400`
- this is handled through Nest validation behavior

### Configuration Errors

- missing or broken backend configuration should surface as server-side errors
- the response should be clean and not expose secrets or raw internal configuration state

### Persistence Errors

- DB write failures should return a generic server error
- raw driver or SQL error messages should not be exposed directly to the client

## Turnstile and Anti-Abuse Boundary

This step intentionally does not include:

- `turnstileToken`
- Turnstile verification
- throttling
- body-size abuse controls

Those protections belong to Step 8 and should not be folded into this step.

## Testing Scope

This step should be testable through:

- DTO validation tests
- service tests for normalization and null handling
- controller tests for endpoint wiring and response behavior

## Completion Criteria

Step 3 is complete when all of the following are true:

- the full first-version submission DTO exists
- DTO validation enforces enums and numeric boundaries
- create service performs normalization and optional-null handling
- `POST /salary-entries` exists
- success responses exclude `normalized_*` fields
- error handling does not leak raw internal failures

## Notes

- This step defines the write contract for submission before any frontend form work starts
- If future product changes add new submission fields, they should be handled by updating schema, DTO, and frontend form together in a later step
