import {
  Inject,
  Injectable,
  InternalServerErrorException,
} from "@nestjs/common";
import {
  normalizeDisplayString,
  normalizeLookupString,
} from "../common/normalization/normalize-string";
import { DATABASE } from "../db/db.module";
import type { DrizzleDb } from "../db/db.module";
import { salaryEntries } from "../db/schema";
import { CreateSalaryEntryDto } from "./dto/create-salary-entry.dto";

const normalizeOptionalDisplayString = (value: string | undefined) =>
  value === undefined ? null : normalizeDisplayString(value);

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
          jobLevel: normalizeOptionalDisplayString(dto.jobLevel),
          industry: normalizeOptionalDisplayString(dto.industry),
          employmentType: dto.employmentType,
          location: normalizeDisplayString(dto.location),
          normalizedLocation: normalizeLookupString(dto.location),
          remotePolicy: dto.remotePolicy,
          yearsAtCompany: dto.yearsAtCompany.toString(),
          totalYearsExperience: dto.totalYearsExperience.toString(),
          salaryMonths: dto.salaryMonths?.toString() ?? null,
          monthlyBaseSalary: dto.monthlyBaseSalary,
          annualBonus: dto.annualBonus,
          annualStock: dto.annualStock,
          otherCashBonus: dto.otherCashBonus,
          annualTotalComp: dto.annualTotalComp,
          currency: dto.currency,
          officialHoursPerDay: dto.officialHoursPerDay.toString(),
          actualHoursPerDay: dto.actualHoursPerDay.toString(),
          overtimeFrequency: dto.overtimeFrequency,
          stressLevel: dto.stressLevel ?? null,
          workLifeBalance: dto.workLifeBalance ?? null,
          growthOpportunity: dto.growthOpportunity ?? null,
          autonomyLevel: dto.autonomyLevel ?? null,
          communicationQuality: dto.communicationQuality ?? null,
          educationLevel: normalizeOptionalDisplayString(dto.educationLevel),
          managementScope: normalizeOptionalDisplayString(dto.managementScope),
          notes: normalizeOptionalDisplayString(dto.notes),
        })
        .returning();

      return {
        id: created.id,
        companyName: created.companyName,
        jobTitle: created.jobTitle,
        jobLevel: created.jobLevel,
        industry: created.industry,
        employmentType: created.employmentType,
        location: created.location,
        remotePolicy: created.remotePolicy,
        yearsAtCompany: created.yearsAtCompany,
        totalYearsExperience: created.totalYearsExperience,
        salaryMonths: created.salaryMonths,
        monthlyBaseSalary: created.monthlyBaseSalary,
        annualBonus: created.annualBonus,
        annualStock: created.annualStock,
        otherCashBonus: created.otherCashBonus,
        annualTotalComp: created.annualTotalComp,
        currency: created.currency,
        officialHoursPerDay: created.officialHoursPerDay,
        actualHoursPerDay: created.actualHoursPerDay,
        overtimeFrequency: created.overtimeFrequency,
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
      };
    } catch {
      throw new InternalServerErrorException("Failed to create salary entry");
    }
  }
}
