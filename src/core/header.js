// ================
// Imports
// ================
import { createIcons, Menu, Search, Bell, Moon, Sun, UserRound } from "lucide";

export function createHeader() {
  const header = document.querySelector("header");
  header.innerHTML = `
    <div class="w-full px-4 sm:px-8 flex justify-between items-center gap-2">
          <div class="flex items-center gap-2">

         <div class="text-muted p-2 rounded-md bg-surface-2 hover:text-text hover:cursor-pointer transition-colors" id="menu">
            <i data-lucide="menu"></i>
            </div>

            <!-- Search Bar -->
            <div class="hidden bg-surface-2 xs:flex items-center gap-2 p-2 rounded-md">
              <div class="text-muted">
                <i data-lucide="search"></i>
              </div>
              <div class="sm:max-w-70">
                <input
                  type="text"
                  name="search"
                  class="w-full outline-none text-muted"
                  id="search"
                  placeholder="Search..."
                />
              </div>
            </div>
          </div>

          <!-- User Actions -->
          <div class="text-muted flex items-center gap-1">
            <div class="text-muted p-2 rounded-md hover:bg-surface-2 hover:text-text hover:cursor-pointer transition-colors">
              <i data-lucide="moon" class="mood mood--dark"></i>
              <i data-lucide="sun" class="mood mood--light"></i>
            </div>
            <div class="text-muted p-2 rounded-md hover:bg-surface-2 hover:text-text hover:cursor-pointer transition-colors">
              <i data-lucide="bell"></i>
            </div>
            <div class="text-muted p-2 rounded-md hover:bg-surface-2 hover:text-text hover:cursor-pointer transition-colors">
              <i data-lucide="userRound"></i>
            </div>
          </div>
        </div>
  `;
  createIcons({ icons: { Search, Menu, Bell, Moon, Sun, UserRound } });
}

document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const moodToggle = document.querySelector(".mood").parentElement;
  const dashboard = document.querySelector("#dashboard");
  const menuBtn = document.querySelector("#menu");
  const sidebar = document.querySelector("aside");
  let currentTheme = localStorage.getItem("theme") || "light";

  html.setAttribute("data-theme", currentTheme);

  moodToggle.addEventListener("click", () => {
    currentTheme = localStorage.getItem("theme") || "light";
    html.setAttribute("data-theme", currentTheme === "light" ? "dark" : "light");
    localStorage.setItem("theme", currentTheme === "light" ? "dark" : "light");
  });

  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    sidebar.classList.toggle("active");
    dashboard.classList.toggle("active");
  });
});
