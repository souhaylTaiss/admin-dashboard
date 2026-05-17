// ===============
// Imports
// ===============
import { createInventory } from "./pages/business/inventory";
import { createSales } from "./pages/business/sales";

// ===============
// Constants
// ===============
const routes = {
  business: createOverviewPage,
  crm: createInventory,
  sales: createSales,
  inventory: () => console.log("inventory"),
  transactions: () => console.log("trans"),
  goals: () => console.log("goals"),
  leads: () => console.log("leads"),
  deals: () => console.log("deals"),
  activities: () => console.log("act"),
  clients: () => console.log("clients"),
  invoices: () => console.log("invoices"),
  settings: () => console.log("settings"),
};

// ===============
// Main Functions
// ===============
function createOverviewPage() {
  const container = document.createElement("div");
  container.classList.add("p-4");
  container.innerHTML = `
    <h1 class="text-2xl font-bold mb-4">Overview</h1>
    <p>
      Welcome to the admin dashboard! Here you can manage your campaigns, leads, sales, and more.
    </p>
  `;
  return container;
}

function renderPage(path) {
  const main = document.querySelector("main");
  main.innerHTML = "";
  const route = routes[path] || createNotFoundPage;

  main.append(route());
}

function createNotFoundPage() {
  const container = document.createElement("div");
  container.classList.add("p-4");
  container.innerHTML = `
    <h1 class="text-2xl font-bold mb-4">404 - Page Not Found</h1>
    <p>The page you are looking for does not exist.</p>
  `;
  return container;
}

export function initRouter() {
  renderPage("sales");
  window.location.hash = "sales";
  window.addEventListener("hashchange", () => {
    renderPage(window.location.hash.slice(1));
  });
}
