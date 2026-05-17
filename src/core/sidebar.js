// ====================
// Imports
// ====================
import {
  createIcons,
  LayoutDashboard,
  TrendingUp,
  Package,
  ArrowLeftRight,
  Target,
  UserPlus,
  Handshake,
  CalendarCheck,
  Users,
  FileText,
  Settings,
  AtSign,
} from "lucide";

// ====================
// Main Functions
// ====================
export function createSidebar() {
  const sidebar = document.querySelector("aside");
  sidebar.innerHTML = `
   <!-- Logo -->
<div class="logo-wrapper h-17.5 flex items-center px-4 sm:px-8 border-b border-border">
  <img src="src/assets/icons/dark-logo.svg"         alt="logo" class="logo logo--dark-full" />
  <img src="src/assets/icons/light-logo.svg"        alt="logo" class="logo logo--light-full" />
  <img src="src/assets/icons/short-light-logo.svg"  alt="logo" class="logo logo--light-short" />
  <img src="src/assets/icons/short-dark-logo.svg"   alt="logo" class="logo logo--dark-short" />
</div>

<!-- Navigation -->
<div class="pt-6 px-2 sm:px-4 *:mb-4 text-sm font-medium" >

  <!-- Overview -->
  <div class="box">
    <div class="nav-divider text-xs text-subtle uppercase px-4 flex items-center gap-2">
      <span class="grow h-[.5px] bg-subtle"></span>
      <span>Overview</span>
      <span class="grow h-[.5px] bg-subtle"></span>
    </div>
    <ul class="pt-2">
      <li>
        <a href="#business" class="nav-link active">
          <i data-lucide="LayoutDashboard" class="w-4.5 h-4.5"></i>
          <span>Business Overview</span>
        </a>
      </li>
      <li>
        <a href="#crm" class="nav-link">
          <i data-lucide="LayoutDashboard" class="w-4.5 h-4.5"></i>
          <span>CRM Overview</span>
        </a>
      </li>
    </ul>
  </div>

  <!-- Business -->
  <div class="box">
    <div class="nav-divider text-xs text-subtle uppercase px-4 flex items-center gap-2">
      <span class="grow h-[.5px] bg-subtle"></span>
      <span>Business</span>
      <span class="grow h-[.5px] bg-subtle"></span>
    </div>
    <ul class="pt-2">
      <li>
        <a href="#sales" class="nav-link">
          <i data-lucide="TrendingUp" class="w-4.5 h-4.5"></i>
          <span>Sales</span>
        </a>
      </li>
      <li>
        <a href="#inventory" class="nav-link">
          <i data-lucide="Package" class="w-4.5 h-4.5"></i>
          <span>Inventory</span>
        </a>
      </li>
      <li>
        <a href="#transactions" class="nav-link">
          <i data-lucide="ArrowLeftRight" class="w-4.5 h-4.5"></i>
          <span>Transactions</span>
        </a>
      </li>
      <li>
        <a href="#goals" class="nav-link">
          <i data-lucide="Target" class="w-4.5 h-4.5"></i>
          <span>Goals</span>
        </a>
      </li>
    </ul>
  </div>

  <!-- CRM -->
  <div class="box">
    <div class="nav-divider text-xs text-subtle uppercase px-4 flex items-center gap-2">
      <span class="grow h-[.5px] bg-subtle"></span>
      <span>CRM</span>
      <span class="grow h-[.5px] bg-subtle"></span>
    </div>
    <ul class="pt-2">
      <li>
        <a href="#leads" class="nav-link">
          <i data-lucide="UserPlus" class="w-4.5 h-4.5"></i>
          <span>Leads</span>
        </a>
      </li>
      <li>
        <a href="#deals" class="nav-link">
          <i data-lucide="Handshake" class="w-4.5 h-4.5"></i>
          <span>Deals</span>
        </a>
      </li>
      <li>
        <a href="#activities" class="nav-link">
          <i data-lucide="CalendarCheck" class="w-4.5 h-4.5"></i>
          <span>Activities</span>
        </a>
      </li>
      <li>
        <a href="#clients" class="nav-link">
          <i data-lucide="Users" class="w-4.5 h-4.5"></i>
          <span>Clients</span>
        </a>
      </li>
    </ul>
  </div>

  <!-- Shared -->
  <div class="box">
    <div class="nav-divider text-xs text-subtle uppercase px-4 flex items-center gap-2">
      <span class="grow h-[.5px] bg-subtle"></span>
      <span>Shared</span>
      <span class="grow h-[.5px] bg-subtle"></span>
    </div>
    <ul class="pt-2">
      <li>
        <a href="#invoices" class="nav-link">
          <i data-lucide="FileText" class="w-4.5 h-4.5"></i>
          <span>Invoices</span>
        </a>
      </li>
      <li>
        <a href="#settings" class="nav-link">
          <i data-lucide="Settings" class="w-4.5 h-4.5"></i>
          <span>Settings</span>
        </a>
      </li>
    </ul>
  </div>

</div>
        `;
  createIcons({ icons: {
  LayoutDashboard,
  TrendingUp,
  Package,
  ArrowLeftRight,
  Target,
  UserPlus,
  Handshake,
  CalendarCheck,
  Users,
  FileText,
  Settings, }
 });
}

// ===============
// Events
// ===============
document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.querySelector("aside");
  const links = sidebar.querySelectorAll("a");

  document.addEventListener("click", (e) => {
    if (e.target.closest("aside")) return;
    sidebar.classList.remove("active");
  });

  links.forEach(link => {
    link.addEventListener("click",() => {
      const activeLink = sidebar.querySelector("a.active");
      activeLink?.classList.remove("active");
      link.classList.add("active")
    })
  })
});
