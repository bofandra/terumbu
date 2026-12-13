import assert from "node:assert/strict";
import test from "node:test";
import { campaignAcceptsDonations } from "../src/lib/domain";

test("public campaign actions follow status, end date and paid totals", () => {
  const now = new Date("2026-12-13T01:00:00Z");
  const future = new Date("2026-12-14T01:00:00Z");
  assert.equal(campaignAcceptsDonations("published", null, 50, 100, now), true);
  assert.equal(campaignAcceptsDonations("published", future, 50, 100, now), true);
  assert.equal(campaignAcceptsDonations("published", now, 50, 100, now), false);
  assert.equal(campaignAcceptsDonations("published", future, 100, 100, now), false);
  for (const status of ["funded", "completed", "draft", "archived"]) {
    assert.equal(campaignAcceptsDonations(status, future, 50, 100, now), false);
  }
});
