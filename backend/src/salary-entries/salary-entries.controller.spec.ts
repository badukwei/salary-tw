import { CreateSalaryEntryDto } from "./dto/create-salary-entry.dto";
import { SalaryEntriesController } from "./salary-entries.controller";

const validDto: CreateSalaryEntryDto = {
  companyName: "TSMC",
  jobTitle: "Software Engineer",
  employmentType: "full_time",
  location: "Taipei",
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

describe("SalaryEntriesController", () => {
  it("delegates creation requests to the salary entries service", async () => {
    const createdEntry = { id: "entry-1", companyName: "TSMC" };
    const service = { create: jest.fn().mockResolvedValue(createdEntry) };
    const controller = new SalaryEntriesController(service as never);

    await expect(controller.create(validDto)).resolves.toBe(createdEntry);
    expect(service.create).toHaveBeenCalledWith(validDto);
  });
});
