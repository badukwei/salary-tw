import { Module } from "@nestjs/common";
import { SalaryEntriesController } from "./salary-entries.controller";
import { SalaryEntriesService } from "./salary-entries.service";

@Module({
  controllers: [SalaryEntriesController],
  providers: [SalaryEntriesService],
})
export class SalaryEntriesModule {}
