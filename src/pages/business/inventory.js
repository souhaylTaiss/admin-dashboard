
export function createInventory() {
  const container = document.createElement("div");
  container.innerHTML =  `
          <!-- Campaign Header -->
          <div class="p-4 text-center sm:text-start flex flex-wrap  justify-center sm:justify-between items-center">
            <!-- Campaign Title -->
            <div>
              <h2 class="text-2xl font-extrabold mb-1">Campaigns</h2>
              <p class="text-sm text-gray-500">Manage and optimize your active marketing efforts.</p>
            </div>

            <!-- Campaign Actions -->
            <div class="flex gap-2 mt-4">
              <button class="flex items-center gap-2 p-2 rounded border border-gray-500 cursor-pointer">
                <img src="src/assets/icons/download.svg" alt="Download">
                <span>Export CSV</span>
              </button>
              <button class="flex items-center bg-primary text-white gap-2 p-2 rounded cursor-pointer">
                <img src="src/assets/icons/plus.svg" alt="Download">
                <span>Add Campaign</span>
              </button>
            </div>
          </div>

          <!-- Filter -->
          <div class="flex gap-1 p-4">
            <!-- Search -->
             <div class="flex items-center gap-2 bg-white p-1 rounded">
              <div class="w-5">
                <img src="./src/assets/icons/search.svg" alt="search" />
              </div>
              <div class="sm:w-40">
                <input
                  type="text"
                  name="search"
                  class="w-full outline-none "
                  id="search"
                  placeholder="Search..."
                />
              </div>
            </div>

          </div>
  `
  return container;
}
