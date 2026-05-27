import {
  IsIn,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Matches,
  Max,
  MaxLength,
  Min,
} from "class-validator";
import {
  currencyEnum,
  employmentTypeEnum,
  overtimeFrequencyEnum,
  remotePolicyEnum,
} from "../../db/schema";

const MAX_MONEY_AMOUNT = 2_000_000_000;
const HAS_NON_WHITESPACE = /\S/;

export class CreateSalaryEntryDto {
  @IsString()
  @IsNotEmpty()
  @Matches(HAS_NON_WHITESPACE)
  @MaxLength(120)
  companyName!: string;

  @IsString()
  @IsNotEmpty()
  @Matches(HAS_NON_WHITESPACE)
  @MaxLength(120)
  jobTitle!: string;

  @IsOptional()
  @IsString()
  @Matches(HAS_NON_WHITESPACE)
  @MaxLength(80)
  jobLevel?: string;

  @IsOptional()
  @IsString()
  @Matches(HAS_NON_WHITESPACE)
  @MaxLength(80)
  industry?: string;

  @IsIn(employmentTypeEnum.enumValues)
  employmentType!: (typeof employmentTypeEnum.enumValues)[number];

  @IsString()
  @IsNotEmpty()
  @Matches(HAS_NON_WHITESPACE)
  @MaxLength(120)
  location!: string;

  @IsIn(remotePolicyEnum.enumValues)
  remotePolicy!: (typeof remotePolicyEnum.enumValues)[number];

  @IsNumber({ maxDecimalPlaces: 1 })
  @Min(0)
  @Max(99.9)
  yearsAtCompany!: number;

  @IsNumber({ maxDecimalPlaces: 1 })
  @Min(0)
  @Max(99.9)
  totalYearsExperience!: number;

  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 1 })
  @Min(0)
  @Max(36)
  salaryMonths?: number;

  @IsInt()
  @Min(0)
  @Max(MAX_MONEY_AMOUNT)
  monthlyBaseSalary!: number;

  @IsInt()
  @Min(0)
  @Max(MAX_MONEY_AMOUNT)
  annualBonus!: number;

  @IsInt()
  @Min(0)
  @Max(MAX_MONEY_AMOUNT)
  annualStock!: number;

  @IsInt()
  @Min(0)
  @Max(MAX_MONEY_AMOUNT)
  otherCashBonus!: number;

  @IsInt()
  @Min(0)
  @Max(MAX_MONEY_AMOUNT)
  annualTotalComp!: number;

  @IsIn(currencyEnum.enumValues)
  currency!: (typeof currencyEnum.enumValues)[number];

  @IsNumber({ maxDecimalPlaces: 1 })
  @Min(0)
  @Max(24)
  officialHoursPerDay!: number;

  @IsNumber({ maxDecimalPlaces: 1 })
  @Min(0)
  @Max(24)
  actualHoursPerDay!: number;

  @IsIn(overtimeFrequencyEnum.enumValues)
  overtimeFrequency!: (typeof overtimeFrequencyEnum.enumValues)[number];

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
  @Matches(HAS_NON_WHITESPACE)
  @MaxLength(120)
  educationLevel?: string;

  @IsOptional()
  @IsString()
  @Matches(HAS_NON_WHITESPACE)
  @MaxLength(120)
  managementScope?: string;

  @IsOptional()
  @IsString()
  @Matches(HAS_NON_WHITESPACE)
  @MaxLength(1000)
  notes?: string;
}
