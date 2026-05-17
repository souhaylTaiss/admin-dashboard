// ====================
// Imports
// ====================
import { createTitle } from "../../components/title.js";
import { createKpiCard } from "../../components/kpi-card";
import { createTable } from "../../components/table.js";
import { createFilter } from "../../components/filter.js";
import { createIcons, RefreshCcw, Download } from "lucide";

// ====================
// Main Functions
// ====================
export function createSales() {
  const section = document.createElement("section");

  section.innerHTML = `
  ${createTitle("Sales", "Track revenue, orders, and performance metrics.")}

   <div class="kpis-wrapper mt-8 grid grid-cols-1 gap-4">
    ${createKpiCard("Total Sales", "$25,000", "+15%")}
    ${createKpiCard("New Customers", "1,250", "+10%")}
    ${createKpiCard("Average Order Value", "$250", "-5%")}
    ${createKpiCard("Customer Retention", "85%", "+2%")}
   </div>

   ${createFilter()}

   <div class="p-2 bg-surface rounded-md border border-border mt-4">
    ${createTable()}
   </div>
        `;
  return section;
}

// ===============
// Events
// ===============
document.addEventListener("DOMContentLoaded", () => {
  createIcons({ icons: { RefreshCcw, Download }});
});
