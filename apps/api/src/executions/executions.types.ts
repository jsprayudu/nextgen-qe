import { ExecutionStatus, TestResultStatus } from "@prisma/client";
import { Prisma } from "@prisma/client";

export interface CreateTestResultInput {
  name: string;
  status: TestResultStatus;
  durationMs?: number;
  errorMessage?: string;
  details?: Prisma.InputJsonValue;
}

export interface CreateExecutionInput {
  name: string;
  status?: ExecutionStatus;
  startedAt?: string;
  completedAt?: string;
  results?: CreateTestResultInput[];
}
