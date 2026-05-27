# Task Tracker Web App

A modern, visually stunning, and highly responsive Task Tracker web application built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, **Prisma ORM**, **Supabase (PostgreSQL)**, and **NextAuth**.

---

## 🌟 Key Features

- **Secure Authentication**: User signup, login, and session persistence powered by NextAuth Credentials Provider.
- **Interactive Task Board**: Real-time CRUD operations to create, edit, delete, and filter tasks.
- **Dynamic Task Metadata**: Manage tasks with details like:
  - **Title** & **Description**
  - **Priority levels**: Low 🔵, Medium 🟡, High 🔴
  - **Status columns**: To Do, In Progress, Done
  - **Due Dates** with visual countdowns and overdue tracking
- **Analytical Dashboard Overview**: High-fidelity overview cards detailing task distribution counts (Total, To Do, In Progress, Done, Overdue) featuring premium top-accent status borders and hover elevation transitions.
- **RESTful API Layer**: Structured through Next.js API Routes ensuring clean separation of concerns and preventing UI components from making direct database calls.
- **Fully Responsive UI**: Mobile-first design optimized for mobile (375px) up to ultra-wide desktop viewports.

---

## 🏗️ Architectural Pattern: Atomic Design Methodology

This project strictly adheres to the **Atomic Design Methodology** to ensure maximum code reusability, modularity, and clean structure. Components are organized as follows:

```
src/components/
├── atoms/          # Smallest independent functional UI units
│   ├── Button.tsx
│   ├── Badge.tsx
│   ├── Input.tsx
│   ├── Label.tsx
│   └── Avatar.tsx
├── molecules/      # Combinations of multiple Atoms
│   ├── FormField.tsx
│   ├── PriorityBadge.tsx
│   ├── SearchBar.tsx
│   ├── StatusBadge.tsx
│   └── TaskCard.tsx
├── organisms/      # Complex UI sections composed of Atoms/Molecules
│   ├── DashboardStats.tsx
│   ├── Navbar.tsx
│   ├── TaskBoard.tsx
│   └── TaskForm.tsx
└── templates/      # Layout structures with generic slot configurations
    ├── AuthLayout.tsx
    └── DashboardLayout.tsx
```

---

## ⚡ Next.js 16 Conventions & Enhancements

This project uses the bleeding-edge **Next.js 16** conventions:
1. **Asynchronous Route Parameters**: Dynamic segment contexts (`params`) are treated as asynchronous `Promise` objects. The task API (`src/app/api/tasks/[id]/route.ts`) awaits parameters (`const { id } = await params;`) before query dispatching, ensuring total compilation type-safety.
2. **Next.js 16 Proxy Migration**: Migrated the deprecated `middleware.ts` system to the newer `proxy.ts` convention, which runs closer to edge routing blocks, maintaining high session efficiency.

---

## 🗄️ Database & Schema Design

Powered by PostgreSQL (hosted on **Supabase**) via Drizzle/Prisma schema management:

### 1. `User` Model
- Holds credentials and system registration details.
- Has a one-to-many relationship with the `Task` model.

### 2. `Task` Model
- Connects back to `User` via foreign key `userId`.
- Uses cascade deletions (`onDelete: Cascade`) to ensure referential integrity.

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18.x or later recommended)
- Supabase account (or compatible cloud PostgreSQL instance)

### Local Setup

1. **Clone and Install Dependencies**:
   ```bash
   cd task-tracker
   npm install
   ```

2. **Configure Environment Variables**:
   Create a `.env` file in the root directory based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Fill in the required database credentials and NextAuth secrets:
   ```env
   DATABASE_URL="postgresql://username:password@db.supabase.co:6543/postgres"
   DIRECT_URL="postgresql://username:password@db.supabase.co:6543/postgres"
   NEXTAUTH_SECRET="your-32-character-secret"
   NEXTAUTH_URL="http://localhost:3000"
   ```

3. **Synchronize Schema**:
   Push the Prisma schema to your live Supabase instance:
   ```bash
   npx prisma db push
   ```

4. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Access the app locally at [http://localhost:3000](http://localhost:3000).

---

## 📜 Environmental Variable Requirements

| Variable Name | Description | Example / Default |
| --- | --- | --- |
| `DATABASE_URL` | Supabase Postgres Pooler connection URL (Prisma) | `postgresql://postgres:pwd@aws-1.pooler.supabase.com:6543/postgres` |
| `DIRECT_URL` | Direct connection URL to PostgreSQL database | `postgresql://postgres:pwd@aws-1.pooler.supabase.com:5432/postgres` |
| `NEXTAUTH_SECRET` | Secret key used to sign NextAuth session JWTs | Generate using `openssl rand -base64 32` |
| `NEXTAUTH_URL` | Base URL of the application context | `http://localhost:3000` |

---

## ⚠️ Known Limitations & Assumptions

- **Credentials Authentication Only**: Uses standard email/password security instead of complex OAuth (GitHub/Google) providers, matching the specific brief requirements.
- **Local Time Zone Conversions**: E.g. Due dates are converted to user local dates through `toLocaleDateString`.
