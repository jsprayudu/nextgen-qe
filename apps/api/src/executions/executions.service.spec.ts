import { describe, expect, it, vi } from "vitest";
import { ExecutionsService } from "./executions.service";

describe("ExecutionsService", () => {
  it("persists an execution and includes its test results", async () => {
    const expected = { id: "run_123", name: "API smoke", results: [] };
    const prisma = {
      executionRun: {
        create: vi.fn().mockResolvedValue(expected)
      }
    };
    const service = new ExecutionsService(prisma as never);

    const result = await service.create({
      name: "API smoke",
      results: [{ name: "health endpoint", status: "PASSED" as never }]
    });

    expect(prisma.executionRun.create).toHaveBeenCalledOnce();
    expect(prisma.executionRun.create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ name: "API smoke" }),
        include: { results: true }
      })
    );
    expect(result).toEqual(expected);
  });

  it("limits history page size to 100", async () => {
    const prisma = {
      executionRun: {
        findMany: vi.fn().mockResolvedValue([])
      }
    };
    const service = new ExecutionsService(prisma as never);

    await service.findAll(500, -10);

    expect(prisma.executionRun.findMany).toHaveBeenCalledWith(
      expect.objectContaining({ take: 100, skip: 0 })
    );
  });
});
