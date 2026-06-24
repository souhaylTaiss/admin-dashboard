# Syntra

A multi-sheet, Google Sheets-backed SaaS dashboard for small businesses. Syntra turns a Google Sheet into a full operational backend — invoicing, sales, inventory, deals, leads, clients, transactions, and goal tracking — behind a fast, single-page dashboard.

## Overview

Most small businesses already run their operations out of spreadsheets. Syntra meets them there instead of forcing a migration: it uses Google Sheets as the data layer and Google Apps Script as the API, with a vanilla JS frontend on top.

Each user copies a template Google Sheet and deploys their own Apps Script Web App from it.
<img width="1920" height="1080" alt="Screenshot (53)" src="https://github.com/user-attachments/assets/785806d7-ce5f-4d1c-b2e7-825a6d4b30f1" />

## Tech Stack

- **Frontend:** Vanilla JavaScript, Vite
- **Backend:** Google Apps Script (Web App, deployed per-user)
- **Data layer:** Google Sheets
- **Routing:** Hash-based SPA router

## Architecture

### Data layer — Google Sheets

The Sheet is the database. It's organized into nine tabs, each acting as a table:

| Tab | Purpose |
|---|---|
| Invoice | Invoice generation and line items |
| Sales | Sales records |
| Inventory | Stock levels and product data |
| Deals | Active and closed deals |
| Leads | Lead pipeline |
| Clients | Client records |
| Transactions | Financial transaction log |
| Goals | Business targets and tracking |
| Setup | Configuration and reference data |

**SKU** is the canonical row identifier across the relevant tabs, used for all row lookups and updates.

### Backend — Apps Script API

The Apps Script Web App exposes a CRUD-style API over the Sheet:

- Row lookup is done via **SKU matching**, not fixed row indices, so reordering or filtering the Sheet doesn't break data integrity.
- **Dynamic header scanning** reads column positions from the header row at runtime rather than hardcoding column letters/indices — the API adapts if columns are reordered or added.
- CORS is handled to allow the Web App to be called directly from the frontend's domain.

### Frontend — SPA on Vite

- **Hash-based routing** (`#/page`) keeps the app a true single-page app while remaining simple to deploy as static files.
- A **`pageInitMap`** pattern maps each route to its initialization function, run after that page's HTML is injected into the DOM — keeping per-page setup logic isolated and predictable.
- **Isolated per-page state**: each page manages its own state rather than relying on a single global store.
- **In-memory caching** (via `Map`) for data fetched from the Apps Script API, with **write invalidation** — any write to a tab invalidates that tab's cache entry so the next read is fresh.

### Multi-tenancy & distribution model

Syntra is distributed as a self-hosted SaaS rather than a centrally hosted service:

1. User signs up via Firebase Authentication.
2. User copies the Syntra template Google Sheet into their own Google account.
3. User deploys their own copy of the Apps Script as a Web App and gets a unique deployment URL.
4. That URL is saved to Firestore, scoped to their user ID.
5. On login, the frontend fetches the user's stored URL and routes all API calls to their personal deployment.

This means each customer's data lives entirely in their own Google account — Syntra holds no business data centrally, only the mapping between user and deployment URL.

## Project Structure

```
syntra/
├── src/
│   ├── pages/          # Page templates + per-page init logic
│   ├── router/          # Hash-based router + pageInitMap
│   ├── api/             # Apps Script API client, caching layer
│   ├── auth/            # Firebase Auth integration
│   └── styles/
├── apps-script/         # Google Apps Script backend source
│   └── Code.gs
├── public/
└── vite.config.js
```

