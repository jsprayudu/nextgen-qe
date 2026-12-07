import { Injectable, NotFoundException } from "@nestjs/common";
import { ExecutionStatus, Prisma } from "@prisma/client";
import { PrismaService } from "../prisma/prisma.service";
import { CreateExecutionInput } from "./executions.types";

@Injectable()
export class ExecutionsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(input: CreateExecutionInput) {
    return this.prisma.executionRun.create({
      data: {
        name: input.name,
        ...(input.status ? { status: input.status } : {}),
        ...(input.startedAt ? { startedAt: new Date(input.startedAt) } : {}),
        ...(input.completedAt ? { completedAt: new Date(input.completedAt) } : {}),
        ...(input.results
          ? {
              results: {
                create: input.results.map((result) => ({
                  name: result.name,
                  status: result.status,
                  ...(result.durationMs !== undefined ? { durationMs: result.durationMs } : {}),
                  ...(result.errorMessage !== undefined ? { errorMessage: result.errorMessage } : {}),
                  ...(result.details !== undefined
                    ? { details: result.details as Prisma.InputJsonValue }
                    : {})
                }))
              }
            }
          : {})
      },
      include: { results: true }
    });
  }

  async findAll(limit = 20, offset = 0) {
    const safeLimit = Math.min(Math.max(limit, 1), 100);
    const safeOffset = Math.max(offset, 0);
    return this.prisma.executionRun.findMany({
      take: safeLimit,
      skip: safeOffset,
      orderBy: { createdAt: "desc" },
      include: { results: true }
    });
  }

  async findOne(id: string) {
    const run = await this.prisma.executionRun.findUnique({
      where: { id },
      include: { results: true }
    });
    if (!run) throw new NotFoundException(`Execution run ${id} was not found`);
    return run;
  }

  async updateStatus(id: string, status: ExecutionStatus) {
    const existing = await this.prisma.executionRun.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException(`Execution run ${id} was not found`);
    return this.prisma.executionRun.update({
      where: { id },
      data: {
        status,
        ...(status === ExecutionStatus.PASSED ||
        status === ExecutionStatus.FAILED ||
        status === ExecutionStatus.CANCELLED
          ? { completedAt: new Date() }
          : {})
      },
      include: { results: true }
    });
  }
}
