import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
export const BENCHMARK_DATA = JSON.parse(
  readFileSync(resolve(__dirname, "../data/erp-tco-2027.json"), "utf8"),
);

/**
 * Calculate 3-year Total Cost of Ownership (USD) for a given ERP vendor and seat count.
 * @param {string} vendorId
 * @param {{ users?: number, years?: number, implementationMidpoint?: boolean }} [opts]
 */
export function calculateErpTco(vendorId, opts = {}) {
  const users = Math.max(1, Number(opts.users ?? 25));
  const years = Math.max(1, Number(opts.years ?? 3));
  const vendor = BENCHMARK_DATA.vendors.find((v) => v.id === vendorId);
  if (!vendor) {
    throw new Error(`Unknown ERP vendor: ${vendorId}`);
  }
  const impl = (vendor.implementationLowUsd + vendor.implementationHighUsd) / 2;
  const year1Annual = (vendor.baseMonthlyUsd + vendor.perUserMonthlyUsd * users) * 12;
  let subscriptionTotal = 0;
  for (let y = 0; y < years; y++) {
    subscriptionTotal += year1Annual * Math.pow(1 + vendor.annualRenewalEscalatorPct / 100, y);
  }
  return {
    vendorId: vendor.id,
    vendorName: vendor.name,
    users,
    years,
    implementationUsd: Math.round(impl),
    subscriptionUsd: Math.round(subscriptionTotal),
    totalTcoUsd: Math.round(impl + subscriptionTotal),
    openSource: vendor.openSource,
  };
}

/**
 * Compare all benchmark vendors sorted by lowest 3-year TCO.
 */
export function compareAllVendors(users = 25, years = 3) {
  return BENCHMARK_DATA.vendors
    .map((v) => calculateErpTco(v.id, { users, years }))
    .sort((a, b) => a.totalTcoUsd - b.totalTcoUsd);
}
