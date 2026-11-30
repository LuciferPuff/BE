import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { stockholmWeekStart } from "@/lib/analyses/stockholm-week";

describe("stockholmWeekStart", () => {
  it("starts the week on Monday 00:00 in winter (CET)", () => {
    const monday = stockholmWeekStart(new Date("2026-11-30T00:30:00+01:00"));
    assert.equal(monday.toISOString(), "2026-11-29T23:00:00.000Z");

    const sunday = stockholmWeekStart(new Date("2026-11-29T23:30:00+01:00"));
    assert.equal(sunday.toISOString(), "2026-11-22T23:00:00.000Z");
  });

  it("starts the week on Monday 00:00 in summer (CEST)", () => {
    const monday = stockholmWeekStart(new Date("2026-06-15T15:00:00+02:00"));
    assert.equal(monday.toISOString(), "2026-06-14T22:00:00.000Z");

    const sunday = stockholmWeekStart(new Date("2026-06-14T23:00:00+02:00"));
    assert.equal(sunday.toISOString(), "2026-06-07T22:00:00.000Z");
  });
});
