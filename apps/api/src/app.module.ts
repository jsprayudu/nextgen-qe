import { Module } from "@nestjs/common";
import { ExecutionsModule } from "./executions/executions.module";
import { HealthController } from "./health.controller";
import { PrismaModule } from "./prisma/prisma.module";

@Module({
  imports: [PrismaModule, ExecutionsModule],
  controllers: [HealthController]
})
export class AppModule {}
