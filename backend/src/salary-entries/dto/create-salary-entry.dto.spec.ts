import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";
import { CreateSalaryEntryDto } from "./create-salary-entry.dto";

const validPayload = {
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

const validatePayload = (payload: Record<string, unknown>) =>
  validate(plainToInstance(CreateSalaryEntryDto, payload));

describe("CreateSalaryEntryDto", () => {
  it("accepts the minimum valid first-version submission payload", async () => {
    await expect(validatePayload(validPayload)).resolves.toHaveLength(0);
  });

  it("rejects unsupported enum values", async () => {
    const errors = await validatePayload({
      ...validPayload,
      currency: "AUD",
      remotePolicy: "mostly_remote",
    });

    expect(errors.map((error) => error.property)).toEqual(
      expect.arrayContaining(["currency", "remotePolicy"]),
    );
  });

  it("rejects negative salary amounts and out-of-range subjective metrics", async () => {
    const errors = await validatePayload({
      ...validPayload,
      monthlyBaseSalary: -1,
      stressLevel: 6,
    });

    expect(errors.map((error) => error.property)).toEqual(
      expect.arrayContaining(["monthlyBaseSalary", "stressLevel"]),
    );
  });

  it("rejects experience and daily hour values that exceed supported bounds", async () => {
    const errors = await validatePayload({
      ...validPayload,
      yearsAtCompany: 100,
      officialHoursPerDay: 25,
    });

    expect(errors.map((error) => error.property)).toEqual(
      expect.arrayContaining(["yearsAtCompany", "officialHoursPerDay"]),
    );
  });

  it("rejects fractional time values with more precision than the database stores", async () => {
    const errors = await validatePayload({
      ...validPayload,
      yearsAtCompany: 2.25,
      actualHoursPerDay: 8.25,
    });

    expect(errors.map((error) => error.property)).toEqual(
      expect.arrayContaining(["yearsAtCompany", "actualHoursPerDay"]),
    );
  });

  it("rejects salary month values outside the strict supported range", async () => {
    const errors = await validatePayload({
      ...validPayload,
      salaryMonths: 36.1,
    });

    expect(errors.map((error) => error.property)).toEqual(
      expect.arrayContaining(["salaryMonths"]),
    );
  });

  it("rejects salary amounts outside the strict supported range", async () => {
    const errors = await validatePayload({
      ...validPayload,
      annualTotalComp: 2_000_000_001,
    });

    expect(errors.map((error) => error.property)).toEqual(
      expect.arrayContaining(["annualTotalComp"]),
    );
  });

  it("rejects required strings that contain only whitespace", async () => {
    const errors = await validatePayload({
      ...validPayload,
      companyName: "   ",
      jobTitle: "\t",
      location: "\n",
    });

    expect(errors.map((error) => error.property)).toEqual(
      expect.arrayContaining(["companyName", "jobTitle", "location"]),
    );
  });

  it("rejects optional strings that contain only whitespace", async () => {
    const errors = await validatePayload({
      ...validPayload,
      industry: "   ",
      notes: "\n",
    });

    expect(errors.map((error) => error.property)).toEqual(
      expect.arrayContaining(["industry", "notes"]),
    );
  });

  it("rejects strings that exceed supported lengths", async () => {
    const errors = await validatePayload({
      ...validPayload,
      companyName: "A".repeat(121),
      jobLevel: "S".repeat(81),
      notes: "N".repeat(1001),
    });

    expect(errors.map((error) => error.property)).toEqual(
      expect.arrayContaining(["companyName", "jobLevel", "notes"]),
    );
  });
});
