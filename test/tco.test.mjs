import test from "node:test";
import assert from "node:assert/strict";
import { BENCHMARK_DATA, calculateErpTco, compareAllVendors } from "../src/index.mjs";

test("dataset contains 7 ERP benchmark vendors", () => {
  assert.equal(BENCHMARK_DATA.vendors.length, 7);
});

test("3-year TCO comparison ranks unlimited-seat ERPNext well below per-seat NetSuite for 25 users", () => {
  const results = compareAllVendors(25, 3);
  const managed = results.find((r) => r.vendorId === "parsimony-managed");
  const netsuite = results.find((r) => r.vendorId === "netsuite");
  assert.ok(managed && netsuite);
  assert.ok(managed.totalTcoUsd < netsuite.totalTcoUsd);
  assert.equal(calculateErpTco("parsimony-seedling", { users: 50, years: 1 }).subscriptionUsd, 599);
});
