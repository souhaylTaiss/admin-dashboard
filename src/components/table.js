// ====================
// Imports
// ====================
import { createIcons, RefreshCcw, Download } from "lucide";

// ====================
// Main Functions
// ====================
export function createTable() {
  return `
  <table class="w-full ">
    <thead>
      <tr>
        <th class="p-2 text-start">Product</th>
        <th class="p-2 text-start">Category</th>
        <th class="p-2 text-start">Price</th>
        <th class="p-2 text-start">Stock</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td class="p-2">Laptop</td>
        <td class="p-2">Electronics</td>
        <td class="p-2">$999.99</td>
        <td class="p-2">10</td>
      </tr>
      <tr>
        <td class="p-2">Mouse</td>
        <td class="p-2">Electronics</td>
        <td class="p-2">$29.99</td>
        <td class="p-2">50</td>
      </tr>
    </tbody>
  </table>`;
}

// ===============
// Events
// ===============
document.addEventListener("DOMContentLoaded", () => {
  createIcons({ icons: { RefreshCcw, Download } });
});
