import { Module } from "@nestjs/common";
import { DbModule } from "./db/db.module";
import { SalaryEntriesModule } from "./salary-entries/salary-entries.module";

@Module({
  imports: [DbModule, SalaryEntriesModule],
})
export class AppModule {}
