# 2027 Mid-Market Cloud ERP TCO Benchmark Dataset & Calculator

Open-source JSON dataset and zero-dependency ESM calculator comparing 3-year Total Cost of Ownership (TCO) across **ERPNext / Parsimony**, **Oracle NetSuite**, **Odoo Enterprise**, **Acumatica**, **SAP Business One**, and **Cin7 Core**.

Full methodology and operator commentary:
- **[2027 Mid-Market ERP Pricing & Implementation Cost Benchmark](https://parsimony.com/blog/2027-mid-market-erp-pricing-and-implementation-cost-benchmark)**
- **[Parsimony Public Pricing](https://parsimony.com/pricing)** · **[ERPNext Hosting Guide](https://parsimony.com/erpnext-hosting)**

## Quick Start

```bash
npm test
```

```js
import { compareAllVendors } from "./src/index.mjs";

console.table(compareAllVendors(25, 3));
```

## License

MIT — free to cite, fork, or embed in procurement models with attribution to [Parsimony](https://parsimony.com/).
