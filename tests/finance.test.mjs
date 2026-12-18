import test from "node:test";
import assert from "node:assert/strict";
import {
  isNewMonth,
  isTransactionDue,
  calculateNextRecurringDate,
} from "../lib/inngest/schedule-utils.js";
import { defaultCategories, categoryColors } from "../data/categories.js";

test("isNewMonth detects month and year transitions", () => {
  assert.equal(
    isNewMonth(new Date("2026-01-15T00:00:00Z"), new Date("2026-01-28T00:00:00Z")),
    false
  );
  assert.equal(
    isNewMonth(new Date("2026-01-31T00:00:00Z"), new Date("2026-02-01T00:00:00Z")),
    true
  );
  assert.equal(
    isNewMonth(new Date("2025-12-15T00:00:00Z"), new Date("2026-12-15T00:00:00Z")),
    true
  );
});

test("isTransactionDue evaluates lastProcessed and nextRecurringDate", () => {
  const now = new Date("2026-05-10T12:00:00Z");

  assert.equal(isTransactionDue({ lastProcessed: null }, now), true);
  assert.equal(
    isTransactionDue(
      {
        lastProcessed: "2026-04-10T12:00:00Z",
        nextRecurringDate: "2026-05-09T12:00:00Z",
      },
      now
    ),
    true
  );
  assert.equal(
    isTransactionDue(
      {
        lastProcessed: "2026-05-01T12:00:00Z",
        nextRecurringDate: "2026-06-01T12:00:00Z",
      },
      now
    ),
    false
  );
});

test("calculateNextRecurringDate advances dates accurately by interval", () => {
  const base = new Date(Date.UTC(2026, 0, 15));

  assert.equal(
    calculateNextRecurringDate(base, "DAILY").toISOString(),
    "2026-01-16T00:00:00.000Z"
  );
  assert.equal(
    calculateNextRecurringDate(base, "WEEKLY").toISOString(),
    "2026-01-22T00:00:00.000Z"
  );
  assert.equal(
    calculateNextRecurringDate(base, "MONTHLY").toISOString(),
    "2026-02-15T00:00:00.000Z"
  );
  assert.equal(
    calculateNextRecurringDate(base, "YEARLY").toISOString(),
    "2027-01-15T00:00:00.000Z"
  );
});

test("defaultCategories and categoryColors stay in sync", () => {
  assert.ok(defaultCategories.length > 0);
  for (const cat of defaultCategories) {
    assert.ok(cat.id && cat.name && cat.type && cat.color);
    assert.equal(categoryColors[cat.id], cat.color);
  }
});
