// ====================
// Imports
// ====================
import { createIcons, RefreshCcw, Download } from "lucide";

// ====================
// Main Functions
// ====================
export function createTitle(title, description) {

  return `
  <div class="flex flex-row justify-between items-center gap-4">
   <div>
         <h2 class="text-2xl xs:text-3xl font-bold">${title}</h2>
         <p class="hidden xs:block text-muted text-sm">
           ${description}
         </p>
   </div>

   <div class="flex gap-2 text-sm font-medium">
    <button class="py-2 px-4 bg-surface rounded-md border border-border flex items-center gap-2 cursor-pointer transition-colors  hover:shadow  ">
      <i data-lucide="refresh-ccw" class="w-4 h-4"></i>
      <span>Refresh</span>
    </button>

    <button class="text-white bg-primary py-2 px-4 rounded-md flex items-center gap-2 cursor-pointer transition-colors hover:bg-primary-dark hover:shadow hover:text-white ">
      <i data-lucide="download" class="w-4 h-4"></i>
      <span>Export</span>
    </button>
   </div>
  </div>

        `;
}

// ===============
// Events
// ===============
document.addEventListener("DOMContentLoaded", () => {
  createIcons({ icons: { RefreshCcw, Download } });
});
