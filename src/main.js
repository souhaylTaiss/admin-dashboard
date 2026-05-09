// ================
// Imports
// ================
import './style.css';

// ================
// Constant
// ================

// ================
// DOM Elements
// ================
const dashboard = document.querySelector("#dashboard");
const menuBtn = document.querySelector("#menu");
const sidebar = document.querySelector("aside");
const header = document.querySelector("header");
const main = document.querySelector("main");

// ================
// Events
// ================


menuBtn.addEventListener("click", e => {
  e.stopPropagation();
  sidebar.classList.toggle("active");
  dashboard.classList.toggle("active");
});

document.addEventListener("click", e => {
  if (e.target.closest("aside")) return;
  sidebar.classList.remove("active");
});
