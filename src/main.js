// ================
// Imports
// ================
import './style.css';
import { createHeader } from './core/header';
import { createSidebar } from './core/sidebar';
import { createShell } from './core/shell';
import { initRouter } from './router';


// Caution, this will import all the icons and bundle them.


// Recommended way, to include only the icons you need.

// ================
// Constant
// ================

// ================
// State
// ================

// ================
// DOM Elements
// ================



// ================
// Events
// ================

function init() {
  createShell();
  createHeader();
  createSidebar();
  initRouter()
}

init();
