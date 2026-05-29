import { InternalServerErrorException } from "@nestjs/common";
import { salaryEntries } from "../db/schema";
import { CreateSalaryEntryDto } from "./dto/create-salary-entry.dto";
import { SalaryEntriesService } from "./salary-entries.service";

const validDto: CreateSalaryEntryDto = {
  companyName: "  TSMC  ",
  jobTitle: "  Software   Engineer  ",
  employmentType: "full_time",
  location: "  Taipei   City ",
  remotePolicy: "hybrid",
  yearsAtCompany: 2.5,
  totalYearsExperience: 5,
  monthlyBaseSalary: 120000,
  annualBonus: 300000,
  annualStock: 500000,
  otherCashBonus: 100000,
  annualTotalComp: 2340000,
  currency: "TWD",
  officialHoursPerDay: 8,
  actualHoursPerDay: 9,
  overtimeFrequency: "sometimes",
};

const createdRow = {
  id: "entry-1",
  companyName: "TSMC",
  normalizedCompanyName: "tsmc",
  jobTitle: "Software Engineer",
  normalizedJobTitle: "software engineer",
  jobLevel: null,
  industry: null,
  location: "Taipei City",
  normalizedLocation: "taipei city",
  employmentType: "full_time",
  remotePolicy: "hybrid",
  yearsAtCompany: "2.5",
  totalYearsExperience: "5",
  salaryMonths: null,
  officialHoursPerDay: "8",
  actualHoursPerDay: "9",
  overtimeFrequency: "sometimes",
  monthlyBaseSalary: 120000,
  annualBonus: 300000,
  annualStock: 500000,
  otherCashBonus: 100000,
  annualTotalComp: 2340000,
  currency: "TWD",
  stressLevel: null,
  workLifeBalance: null,
  growthOpportunity: null,
  autonomyLevel: null,
  communicationQuality: null,
  educationLevel: null,
  managementScope: null,
  notes: null,
  createdAt: new Date("2026-05-29T00:00:00.000Z"),
  updatedAt: new Date("2026-05-29T00:00:00.000Z"),
  deletedAt: null,
};

const createDbMock = (rows = [createdRow]) => {
  const returning = jest.fn().mockResolvedValue(rows);
  const values = jest.fn().mockReturnValue({ returning });
  const insert = jest.fn().mockReturnValue({ values });

  return {
    db: { insert },
    insert,
    values,
    returning,
  };
};

describe("SalaryEntriesService", () => {
  it("normalizes searchable strings and converts missing optional fields to null before insert", async () => {
    const dbMock = createDbMock();
    const service = new SalaryEntriesService(dbMock.db as never);

    await service.create(validDto);

    expect(dbMock.insert).toHaveBeenCalledWith(salaryEntries);
    expect(dbMock.values).toHaveBeenCalledWith(
      expect.objectContaining({
        companyName: "TSMC",
        normalizedCompanyName: "tsmc",
        jobTitle: "Software Engineer",
        normalizedJobTitle: "software engineer",
        location: "Taipei City",
        normalizedLocation: "taipei city",
        jobLevel: null,
        industry: null,
        salaryMonths: null,
        stressLevel: null,
        workLifeBalance: null,
        growthOpportunity: null,
        autonomyLevel: null,
        communicationQuality: null,
        educationLevel: null,
        managementScope: null,
        notes: null,
      }),
    );
  });

  it("normalizes optional display strings before insert when they are provided", async () => {
    const dbMock = createDbMock();
    const service = new SalaryEntriesService(dbMock.db as never);

    await service.create({
      ...validDto,
      jobLevel: "  Senior   Staff ",
      industry: "  Semiconductor ",
      educationLevel: "  Master ",
      managementScope: "  Team   Lead ",
      notes: "  Good   team ",
    });

    expect(dbMock.values).toHaveBeenCalledWith(
      expect.objectContaining({
        jobLevel: "Senior Staff",
        industry: "Semiconductor",
        educationLevel: "Master",
        managementScope: "Team Lead",
        notes: "Good team",
      }),
    );
  });

  it("returns a sanitized public response without normalized lookup fields", async () => {
    const dbMock = createDbMock();
    const service = new SalaryEntriesService(dbMock.db as never);

    const response = await service.create(validDto);

    expect(response).toMatchObject({
      id: "entry-1",
      companyName: "TSMC",
      jobTitle: "Software Engineer",
      location: "Taipei City",
      annualTotalComp: 2340000,
      createdAt: createdRow.createdAt,
      updatedAt: createdRow.updatedAt,
    });
    expect(response).not.toHaveProperty("normalizedCompanyName");
    expect(response).not.toHaveProperty("normalizedJobTitle");
    expect(response).not.toHaveProperty("normalizedLocation");
  });

  it("throws a generic server error when persistence fails", async () => {
    const returning = jest.fn().mockRejectedValue(new Error("raw db failure"));
    const values = jest.fn().mockReturnValue({ returning });
    const insert = jest.fn().mockReturnValue({ values });
    const service = new SalaryEntriesService({ insert } as never);

    await expect(service.create(validDto)).rejects.toThrow(
      new InternalServerErrorException("Failed to create salary entry"),
    );
  });
});
