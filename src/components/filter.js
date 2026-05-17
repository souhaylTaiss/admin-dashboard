// ====================
// Imports
// ====================
import { createIcons, Search, ChevronDown } from "lucide";

// ====================
// Main Functions
// ====================
export function createFilter() {
  return`
  <div class="flex flex-col sm:flex-row gap-4 mt-8 ">
    <div class="bg-surface flex items-center gap-2 p-2 border border-border rounded-md">
      <div class="text-muted">
        <i data-lucide="search"></i>
      </div>
      <div class="sm:max-w-70">
        <input
          type="text"
          name="search"
          class="w-full outline-none text-muted"
          id="filterSearch"
          placeholder="Search..."
        />
      </div>
    </div>

     ${createSelectBox("All Category",["Electronic","Accessories","Home"])}

    </div>
            `;
}

// ===============
// Sub Functions
// ===============
function createSelectBox(value,options) {
  const container = document.createElement("div");
  const selectedBox = document.createElement("div");
  const ul = document.createElement("ul");

  container.className = "relative text-sm text-muted bg-surface p-2 rounded-md outline-none border border-border cursor-pointer";

  selectedBox.className = "flex items-center gap-2";
  selectedBox.innerHTML = `
          <span>${value}</span>
          <i data-lucide="chevron-down" class="w-4 h-4"></i>
  `;
  ul.className = "w-full absolute top-[calc(100%+4px)] inset-s-0 bg-surface p-1 border border-border rounded-md shadow-lg *:py-1 *:px-2 *:hover:bg-surface-2 ";

  options.forEach(option => {
    const li = document.createElement("li");
    li.innerHTML = option;
    ul.append(li);
  });

  container.append(selectedBox, ul);
  return container.outerHTML;
}
// ===============
// Events
// ===============
document.addEventListener("DOMContentLoaded", () => {
  createIcons({ icons: { Search, ChevronDown } });
});
