#!/usr/bin/env node
import { readFile } from "node:fs/promises";

type ApiTest = {
  name: string;
  request: { method?: string; url: string; headers?: Record<string, string>; body?: unknown };
  expect: { status: number; bodyContains?: string };
};

async function run(filePath: string): Promise<number> {
  const definition = JSON.parse(await readFile(filePath, "utf8")) as ApiTest;
  const request: RequestInit = { method: definition.request.method ?? "GET" };
  if (definition.request.headers) request.headers = definition.request.headers;
  if (definition.request.body !== undefined) {
    request.body = JSON.stringify(definition.request.body);
    if (!definition.request.headers) request.headers = { "content-type": "application/json" };
  }

  const response = await fetch(definition.request.url, request);
  const responseText = await response.text();
  const statusPassed = response.status === definition.expect.status;
  const bodyPassed =
    definition.expect.bodyContains === undefined ||
    responseText.includes(definition.expect.bodyContains);
  const passed = statusPassed && bodyPassed;

  console.log(`${passed ? "PASS" : "FAIL"}: ${definition.name}`);
  console.log(`  Expected status: ${definition.expect.status}; actual: ${response.status}`);
  if (!bodyPassed) console.log(`  Response did not contain: ${definition.expect.bodyContains}`);
  return passed ? 0 : 1;
}

const [command, filePath] = process.argv.slice(2);
if (command !== "run" || !filePath) {
  console.error("Usage: nextgen run <test-definition.json>");
  process.exitCode = 2;
} else {
  try {
    process.exitCode = await run(filePath);
  } catch (error) {
    console.error("Test execution error:", error);
    process.exitCode = 1;
  }
}