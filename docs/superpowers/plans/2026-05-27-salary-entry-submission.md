# Salary Entry Submission API Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement `POST /salary-entries` with a full first-version DTO, normalized persistence flow, sanitized success response, and clean validation/error behavior.

**Architecture:** Keep Step 3 limited to the anonymous create path only. The controller should accept a fully validated DTO, pass it into a focused `SalaryEntriesService`, persist through the existing Drizzle `DbModule`, and return a sanitized response that excludes internal lookup fields.

**Tech Stack:** NestJS, class-validator, class-transformer, Drizzle ORM, postgres-js, TypeScript, Jest

---

## File Map

```text
backend/
  src/
    app.module.ts
    salary-entries/
      salary-entries.module.ts
      salary-entries.controller.ts
      salary-entries.controller.spec.ts
      salary-entries.service.ts
      salary-entries.service.spec.ts
      dto/
        create-salary-entry.dto.ts
        create-salary-entry.dto.spec.ts
    common/
      normalization/
        normalize-string.ts
    db/
      db.module.ts
      schema.ts
```

---

## Task 1: Define the Submission DTO and Validation Rules

**Files:**
- Create: `backend/src/salary-entries/dto/create-salary-entry.dto.ts`
- Create: `backend/src/salary-entries/dto/create-salary-entry.dto.spec.ts`

- [ ] **Step 1: Write the failing DTO validation test**

```ts
// /Users/linwgpeter/dev/side-projects/salary-tw/backend/src/salary-entries/dto/create-salary-entry.dto.spec.ts
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { CreateSalaryEntryDto } from './create-salary-entry.dto';

describe('CreateSalaryEntryDto', () => {
  it('rejects unsupported currency values', async () => {
    const dto = plainToInstance(CreateSalaryEntryDto, {
      companyName: 'TSMC',
      jobTitle: 'Software Engineer',
      employmentType: 'full_time',
      location: 'Taipei',
      remotePolicy: 'hybrid',
      yearsAtCompany: 2.5,
      totalYearsExperience: 5,
      monthlyBaseSalary: 120000,
      annualBonus: 300000,
      annualStock: 500000,
      otherCashBonus: 100000,
      annualTotalComp: 2340000,
      currency: 'AUD',
      officialHoursPerDay: 8,
      actualHoursPerDay: 9,
      overtimeFrequency: 'sometimes',
    });

    const errors = await validate(dto);
    expect(errors.some((error) => error.property === 'currency')).toBe(true);
  });
});
```

- [ ] **Step 2: Run the failing DTO test**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw/backend
TMPDIR=/Users/linwgpeter/dev/side-projects/salary-tw/.cache/tmp pnpm test -- --runInBand --no-cache salary-entries/dto/create-salary-entry.dto.spec.ts
```

Expected: FAIL because `create-salary-entry.dto.ts` does not exist.

- [ ] **Step 3: Implement the full first-version DTO**

```ts
// /Users/linwgpeter/dev/side-projects/salary-tw/backend/src/salary-entries/dto/create-salary-entry.dto.ts
import {
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
} from 'class-validator';

export class CreateSalaryEntryDto {
  @IsString()
  @IsNotEmpty()
  companyName!: string;

  @IsString()
  @IsNotEmpty()
  jobTitle!: string;

  @IsOptional()
  @IsString()
  jobLevel?: string;

  @IsOptional()
  @IsString()
  industry?: string;

  @IsString()
  @IsNotEmpty()
  location!: string;

  @IsEnum(['full_time', 'part_time', 'contract', 'intern'])
  employmentType!: 'full_time' | 'part_time' | 'contract' | 'intern';

  @IsEnum(['onsite', 'hybrid', 'remote'])
  remotePolicy!: 'onsite' | 'hybrid' | 'remote';

  @IsNumber()
  @Min(0)
  yearsAtCompany!: number;

  @IsNumber()
  @Min(0)
  totalYearsExperience!: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  salaryMonths?: number;

  @IsNumber()
  @Min(0)
  officialHoursPerDay!: number;

  @IsNumber()
  @Min(0)
  actualHoursPerDay!: number;

  @IsEnum(['rare', 'sometimes', 'often', 'always'])
  overtimeFrequency!: 'rare' | 'sometimes' | 'often' | 'always';

  @IsInt()
  @Min(0)
  monthlyBaseSalary!: number;

  @IsInt()
  @Min(0)
  annualBonus!: number;

  @IsInt()
  @Min(0)
  annualStock!: number;

  @IsInt()
  @Min(0)
  otherCashBonus!: number;

  @IsInt()
  @Min(0)
  annualTotalComp!: number;

  @IsEnum(['TWD', 'USD', 'JPY', 'EUR', 'GBP', 'CNY'])
  currency!: 'TWD' | 'USD' | 'JPY' | 'EUR' | 'GBP' | 'CNY';

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  stressLevel?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  workLifeBalance?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  growthOpportunity?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  autonomyLevel?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(5)
  communicationQuality?: number;

  @IsOptional()
  @IsString()
  educationLevel?: string;

  @IsOptional()
  @IsString()
  managementScope?: string;

  @IsOptional()
  @IsString()
  notes?: string;
}
```

- [ ] **Step 4: Run the DTO test again**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw/backend
TMPDIR=/Users/linwgpeter/dev/side-projects/salary-tw/.cache/tmp pnpm test -- --runInBand --no-cache salary-entries/dto/create-salary-entry.dto.spec.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
git add backend/src/salary-entries/dto
git commit -m "feat: add salary entry submission dto"
```

---

## Task 2: Implement the Create Service Flow

**Files:**
- Create: `backend/src/salary-entries/salary-entries.service.ts`
- Create: `backend/src/salary-entries/salary-entries.service.spec.ts`

- [ ] **Step 1: Write the failing service test**

```ts
// /Users/linwgpeter/dev/side-projects/salary-tw/backend/src/salary-entries/salary-entries.service.spec.ts
import { SalaryEntriesService } from './salary-entries.service';

describe('SalaryEntriesService', () => {
  it('normalizes lookup fields and converts optional values to null before insert', async () => {
    const values = jest.fn().mockResolvedValue([
      {
        id: 'entry-1',
        companyName: 'TSMC',
        normalizedCompanyName: 'tsmc',
      },
    ]);
    const insert = jest.fn().mockReturnValue({ values, returning: () => values() });
    const db = { insert } as any;
    const service = new SalaryEntriesService(db);

    await service.create({
      companyName: '  TSMC  ',
      jobTitle: '  Software Engineer  ',
      employmentType: 'full_time',
      location: '  Taipei ',
      remotePolicy: 'hybrid',
      yearsAtCompany: 2.5,
      totalYearsExperience: 5,
      monthlyBaseSalary: 120000,
      annualBonus: 300000,
      annualStock: 500000,
      otherCashBonus: 100000,
      annualTotalComp: 2340000,
      currency: 'TWD',
      officialHoursPerDay: 8,
      actualHoursPerDay: 9,
      overtimeFrequency: 'sometimes',
    } as any);

    expect(insert).toHaveBeenCalled();
  });
});
```

- [ ] **Step 2: Run the failing service test**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw/backend
TMPDIR=/Users/linwgpeter/dev/side-projects/salary-tw/.cache/tmp pnpm test -- --runInBand --no-cache salary-entries/salary-entries.service.spec.ts
```

Expected: FAIL because the service file does not exist.

- [ ] **Step 3: Implement the create service**

```ts
// /Users/linwgpeter/dev/side-projects/salary-tw/backend/src/salary-entries/salary-entries.service.ts
import { Inject, Injectable, InternalServerErrorException } from '@nestjs/common';
import { DATABASE, DrizzleDb } from '../db/db.module';
import { salaryEntries } from '../db/schema';
import { normalizeDisplayString, normalizeLookupString } from '../common/normalization/normalize-string';
import { CreateSalaryEntryDto } from './dto/create-salary-entry.dto';

@Injectable()
export class SalaryEntriesService {
  constructor(@Inject(DATABASE) private readonly db: DrizzleDb) {}

  async create(dto: CreateSalaryEntryDto) {
    try {
      const [created] = await this.db
        .insert(salaryEntries)
        .values({
          companyName: normalizeDisplayString(dto.companyName),
          normalizedCompanyName: normalizeLookupString(dto.companyName),
          jobTitle: normalizeDisplayString(dto.jobTitle),
          normalizedJobTitle: normalizeLookupString(dto.jobTitle),
          jobLevel: dto.jobLevel ?? null,
          industry: dto.industry ?? null,
          location: normalizeDisplayString(dto.location),
          normalizedLocation: normalizeLookupString(dto.location),
          employmentType: dto.employmentType,
          remotePolicy: dto.remotePolicy,
          yearsAtCompany: dto.yearsAtCompany.toString(),
          totalYearsExperience: dto.totalYearsExperience.toString(),
          salaryMonths: dto.salaryMonths?.toString() ?? null,
          officialHoursPerDay: dto.officialHoursPerDay.toString(),
          actualHoursPerDay: dto.actualHoursPerDay.toString(),
          overtimeFrequency: dto.overtimeFrequency,
          monthlyBaseSalary: dto.monthlyBaseSalary,
          annualBonus: dto.annualBonus,
          annualStock: dto.annualStock,
          otherCashBonus: dto.otherCashBonus,
          annualTotalComp: dto.annualTotalComp,
          currency: dto.currency,
          stressLevel: dto.stressLevel ?? null,
          workLifeBalance: dto.workLifeBalance ?? null,
          growthOpportunity: dto.growthOpportunity ?? null,
          autonomyLevel: dto.autonomyLevel ?? null,
          communicationQuality: dto.communicationQuality ?? null,
          educationLevel: dto.educationLevel ?? null,
          managementScope: dto.managementScope ?? null,
          notes: dto.notes ?? null,
        })
        .returning();

      return {
        id: created.id,
        companyName: created.companyName,
        jobTitle: created.jobTitle,
        jobLevel: created.jobLevel,
        industry: created.industry,
        location: created.location,
        employmentType: created.employmentType,
        remotePolicy: created.remotePolicy,
        yearsAtCompany: created.yearsAtCompany,
        totalYearsExperience: created.totalYearsExperience,
        salaryMonths: created.salaryMonths,
        officialHoursPerDay: created.officialHoursPerDay,
        actualHoursPerDay: created.actualHoursPerDay,
        overtimeFrequency: created.overtimeFrequency,
        monthlyBaseSalary: created.monthlyBaseSalary,
        annualBonus: created.annualBonus,
        annualStock: created.annualStock,
        otherCashBonus: created.otherCashBonus,
        annualTotalComp: created.annualTotalComp,
        currency: created.currency,
        stressLevel: created.stressLevel,
        workLifeBalance: created.workLifeBalance,
        growthOpportunity: created.growthOpportunity,
        autonomyLevel: created.autonomyLevel,
        communicationQuality: created.communicationQuality,
        educationLevel: created.educationLevel,
        managementScope: created.managementScope,
        notes: created.notes,
        createdAt: created.createdAt,
        updatedAt: created.updatedAt,
        deletedAt: created.deletedAt,
      };
    } catch {
      throw new InternalServerErrorException('Failed to create salary entry');
    }
  }
}
```

- [ ] **Step 4: Run the service test again**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw/backend
TMPDIR=/Users/linwgpeter/dev/side-projects/salary-tw/.cache/tmp pnpm test -- --runInBand --no-cache salary-entries/salary-entries.service.spec.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
git add backend/src/salary-entries/salary-entries.service.ts backend/src/salary-entries/salary-entries.service.spec.ts
git commit -m "feat: add salary entry create service"
```

---

## Task 3: Add Controller and Module Wiring

**Files:**
- Create: `backend/src/salary-entries/salary-entries.controller.ts`
- Create: `backend/src/salary-entries/salary-entries.controller.spec.ts`
- Create: `backend/src/salary-entries/salary-entries.module.ts`
- Modify: `backend/src/app.module.ts`

- [ ] **Step 1: Write the failing controller test**

```ts
// /Users/linwgpeter/dev/side-projects/salary-tw/backend/src/salary-entries/salary-entries.controller.spec.ts
import { SalaryEntriesController } from './salary-entries.controller';

describe('SalaryEntriesController', () => {
  it('delegates POST /salary-entries to the service', async () => {
    const service = { create: jest.fn().mockResolvedValue({ id: 'entry-1' }) } as any;
    const controller = new SalaryEntriesController(service);

    await controller.create({ companyName: 'TSMC' } as any);

    expect(service.create).toHaveBeenCalled();
  });
});
```

- [ ] **Step 2: Run the failing controller test**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw/backend
TMPDIR=/Users/linwgpeter/dev/side-projects/salary-tw/.cache/tmp pnpm test -- --runInBand --no-cache salary-entries/salary-entries.controller.spec.ts
```

Expected: FAIL because controller/module files do not exist.

- [ ] **Step 3: Implement the controller and module**

```ts
// /Users/linwgpeter/dev/side-projects/salary-tw/backend/src/salary-entries/salary-entries.controller.ts
import { Body, Controller, Post } from '@nestjs/common';
import { CreateSalaryEntryDto } from './dto/create-salary-entry.dto';
import { SalaryEntriesService } from './salary-entries.service';

@Controller('salary-entries')
export class SalaryEntriesController {
  constructor(private readonly salaryEntriesService: SalaryEntriesService) {}

  @Post()
  create(@Body() dto: CreateSalaryEntryDto) {
    return this.salaryEntriesService.create(dto);
  }
}
```

```ts
// /Users/linwgpeter/dev/side-projects/salary-tw/backend/src/salary-entries/salary-entries.module.ts
import { Module } from '@nestjs/common';
import { SalaryEntriesController } from './salary-entries.controller';
import { SalaryEntriesService } from './salary-entries.service';

@Module({
  controllers: [SalaryEntriesController],
  providers: [SalaryEntriesService],
})
export class SalaryEntriesModule {}
```

```ts
// /Users/linwgpeter/dev/side-projects/salary-tw/backend/src/app.module.ts
import { Module } from '@nestjs/common';
import { DbModule } from './db/db.module';
import { SalaryEntriesModule } from './salary-entries/salary-entries.module';

@Module({
  imports: [DbModule, SalaryEntriesModule],
})
export class AppModule {}
```

- [ ] **Step 4: Run the controller test again**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw/backend
TMPDIR=/Users/linwgpeter/dev/side-projects/salary-tw/.cache/tmp pnpm test -- --runInBand --no-cache salary-entries/salary-entries.controller.spec.ts
```

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
git add backend/src/app.module.ts backend/src/salary-entries
git commit -m "feat: add salary entry submission controller"
```

---

## Task 4: Verify Step 3 and Update Progress

**Files:**
- Modify: `docs/project/PROGRESS.md`

- [ ] **Step 1: Run focused backend verification**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
TMPDIR=/Users/linwgpeter/dev/side-projects/salary-tw/.cache/tmp pnpm --filter backend exec tsc --noEmit --incremental false -p tsconfig.json
```

Expected: PASS.

- [ ] **Step 2: Mark Step 3 complete in progress tracking**

Update:

```md
- [x] Step 3: Salary entry submission API
```

and check off the Step 3 task list entries that were completed.

- [ ] **Step 3: Commit**

```bash
cd /Users/linwgpeter/dev/side-projects/salary-tw
git add docs/project/PROGRESS.md
git commit -m "chore: complete salary entry submission step"
```
