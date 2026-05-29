import { Body, Controller, Post } from "@nestjs/common";
import { CreateSalaryEntryDto } from "./dto/create-salary-entry.dto";
import { SalaryEntriesService } from "./salary-entries.service";

@Controller("salary-entries")
export class SalaryEntriesController {
  constructor(private readonly salaryEntriesService: SalaryEntriesService) {}

  @Post()
  create(@Body() dto: CreateSalaryEntryDto) {
    return this.salaryEntriesService.create(dto);
  }
}
