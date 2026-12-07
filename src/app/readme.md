# Jira Sprint Board — Full-Stack Task & Workflow Tracker

A modern, full-stack **Jira-inspired Kanban & Backlog management application** built with **Next.js (App Router)**, **React**, **TypeScript**, **Zustand**, **Tailwind CSS**, and **Playwright E2E testing**.

🔗 **Live Demo:** [https://turbovercel.vercel.app](https://turbovercel.vercel.app)  
🔑 **Demo Credentials:** `priya@example.com` / `Password123!`

---

## ✨ Key Features

- **Interactive Drag-and-Drop Kanban Board:** Move issues seamlessly across **To Do**, **In Progress**, and **Done** columns using native HTML5 drag-and-drop.
- **Category Filtering & Live Search:** Filter sprint cards by technical domain (`Frontend`, `DevOps`, `Cloud`).
- **Click-to-Edit Issue Modal:** Update issue titles, acceptance criteria descriptions, categories, and workflow statuses in real time.
- **Multi-Page App Router Navigation:**
  - `/` — Interactive Kanban Sprint Board
  - `/backlog` — Tabular project backlog view
  - `/issues/[key]` — Dynamic issue detail page wrapped in `<Suspense>`
- **RESTful Next.js Route Handlers:** Full CRUD operations (`GET`, `POST`, `PATCH`, `DELETE`) exposed via `/api/issues` and `/api/issues/[id]`.
- **Authentication Gate & Session Persistence:** Protected workspace login screen with Zustand `persist` session state and automatic reporter attribution.
- **End-to-End Automated Testing:** Full Playwright test suite covering authentication, drag-and-drop workflows, modal edits, routing, and API endpoints.

---

## 🏗️ System Architecture

The application follows a **decoupled client-server architecture** inside the Next.js App Router. UI components remain completely agnostic of the data layer by communicating exclusively through a centralized **Zustand store**, which synchronizes state with RESTful Next.js Route Handlers.

```mermaid
flowchart TD
    User([User / Browser]) --> AuthGate{Authenticated?}
    AuthGate -- No --> Login[LoginScreen Component]
    Login -- Validates Credentials --> Store
    AuthGate -- Yes --> Router[Next.js App Router]

    subgraph Frontend [Presentation & State Layer]
        Router --> Board["/ (Kanban Drag & Drop Board)"]
        Router --> Backlog["/backlog (Tabular View)"]
        Router --> Detail["/issues/[key] (Dynamic Detail View)"]
        Board --> Modal[EditTaskModal]
        Board & Backlog & Detail <--> Store[(Zustand Store + Persist)]
    end

    subgraph Backend [Next.js Server Route Handlers]
        Store <-- "GET / POST / PATCH / DELETE" --> API["/api/issues & /api/issues/[id]"]
        API <--> DataStore[(In-Memory / Server Data Layer)]
    end
```

---

## 📂 Project Structure

```text
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── issues/
│   │   │       ├── route.ts              # GET all issues, POST new issue
│   │   │       └── [id]/
│   │   │           └── route.ts          # PATCH update/move issue, DELETE issue
│   │   ├── backlog/
│   │   │   └── page.tsx                  # Backlog table view
│   │   ├── issues/
│   │   │   └── [key]/
│   │   │       └── page.tsx              # Dynamic issue detail route (with Suspense)
│   │   ├── layout.tsx                    # Shared top navigation layout
│   │   └── page.tsx                      # Main Kanban drag-and-drop board
│   ├── components/
│   │   ├── EditTaskModal.tsx             # Modal for editing issue details
│   │   └── LoginScreen.tsx               # Authentication gate UI
│   ├── lib/
│   │   └── mockDb.ts                     # Shared TypeScript models & server data store
│   └── store/
│       └── useJiraStore.ts               # Centralized Zustand state & API client actions
├── tests/
│   └── jira-board.spec.ts                # Playwright E2E & API integration tests
├── playwright.config.ts                  # Playwright configuration & webServer setup
└── README.md
```

---

## 🛠️ Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js (App Router) & React |
| **Language** | TypeScript |
| **State Management** | Zustand (with `persist` middleware) |
| **Styling** | Tailwind CSS |
| **Backend API** | Next.js Route Handlers (`GET`, `POST`, `PATCH`, `DELETE`) |
| **E2E Testing** | Playwright (`@playwright/test`) |
| **Deployment** | Vercel (CI/CD via GitHub) |

---

## 🚀 Getting Started Locally

### 1. Clone the Repository
```bash
git clone https://github.com/priya87ravi/turbovercel.git
cd turbovercel
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser and sign in with:
- **Email:** `priya@example.com`
- **Password:** `Password123!`

---

## 🧪 Running Automated Tests

This project includes end-to-end browser and API tests powered by **Playwright**:

```bash
# Run all E2E tests headlessly
npx playwright test

# Open Playwright's interactive visual UI debugger
npx playwright test --ui
```

---

## 🔮 Planned Roadmap

- [ ] Persist issues to **PostgreSQL** using **Prisma ORM**
- [ ] Add **GitHub Actions CI/CD** pipeline to automate Playwright runs on pull requests
- [ ] Integrate **AI Sprint Assistant** to auto-generate acceptance criteria from issue titles
