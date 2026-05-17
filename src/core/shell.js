
export function createShell() {
  const app = document.querySelector("#app")
  app.innerHTML =
  `
  <!-- Dashboard Layout -->
    <div
      class="dashboard"
      id="dashboard"
    >
      <!-- Header -->
      <header class="w-full flex items-center bg-surface border-b border-border">

      </header>

      <!-- Sidebar -->
      <aside></aside>

      <!-- Main Content -->
      <main class="">

      </main>
    </div>
  `
}
