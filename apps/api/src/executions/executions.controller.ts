import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  ParseEnumPipe,
  Post,
  Query,
  Patch
} from "@nestjs/common";
import { ExecutionStatus, TestResultStatus } from "@prisma/client";
import { ExecutionsService } from "./executions.service";
import { CreateExecutionInput } from "./executions.types";

@Controller("executions")
export class ExecutionsController {
  constructor(private readonly executions: ExecutionsService) {}

  @Post()
  create(@Body() body: CreateExecutionInput) {
    if (!body || typeof body.name !== "string" || !body.name.trim()) {
      throw new BadRequestException("name is required");
    }
    if (body.results && !Array.isArray(body.results)) {
      throw new BadRequestException("results must be an array");
    }
    for (const result of body.results ?? []) {
      if (!result.name || !Object.values(TestResultStatus).includes(result.status)) {
        throw new BadRequestException("Each result requires a name and valid status");
      }
    }
    return this.executions.create(body);
  }

  @Get()
  findAll(
    @Query("limit", new ParseIntPipe({ optional: true })) limit = 20,
    @Query("offset", new ParseIntPipe({ optional: true })) offset = 0
  ) {
    return this.executions.findAll(limit, offset);
  }

  @Get(":id")
  findOne(@Param("id") id: string) {
    return this.executions.findOne(id);
  }

  @Patch(":id/status")
  updateStatus(
    @Param("id") id: string,
    @Body("status", new ParseEnumPipe(ExecutionStatus)) status: ExecutionStatus
  ) {
    return this.executions.updateStatus(id, status);
  }
}
