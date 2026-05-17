// ====================
// Imports
// ====================
import { createIcons, TrendingUp, TrendingDown } from "lucide";

// ====================
// Main Functions
// ====================
export function createKpiCard(title, value, change) {
  return `
  <div class="p-4 bg-surface rounded-md border border-border hover:shadow-md transition-shadow">
    <h3 class="text-sm font-medium text-muted ">${title}</h3>
    <div class="mt-2 flex items-center gap-2">
    <p class="text-2xl font-bold mt-2 grow tabular-nums">${value}</p>
    <div >
     chart
    </div>
    </div>

   <div class="mt-1 flex items-center gap-1 text-xs text-muted font-medium">
      <span class="flex items-center gap-1 ${change.startsWith('+') ? 'text-success' : 'text-danger'}">
      <i data-lucide="trending${change.startsWith('+') ? 'Up' : 'Down'}" class="w-4 h-4"></i>
       ${change}
      </span>
      vs last month
    </div>
  </div>
  `;
}

// ===============
// Events
// ===============
document.addEventListener("DOMContentLoaded", () => {
  createIcons({ icons: { TrendingUp, TrendingDown } });
});
