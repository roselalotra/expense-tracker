---
stepsCompleted: [1, 2, 3, 4, 5]
inputDocuments:
  [
    "_bmad-output/planning-artifacts/prd.md",
    "_bmad-output/planning-artifacts/epics.md",
    "_bmad-output/planning-artifacts/stories.md",
  ]
---

# Architecture Decisions for SpendSmart MVP

## Project Context Analysis

### Requirements Overview

**Functional Requirements:**

- **Authentication & User Management:** Users need to register, log in securely, and be redirected to a dashboard. Implies user credential management, secure storage (hashing), and session handling.
- **Transaction Management:** Core functionality involves adding income/expenses with dates, amounts, categories, and optional notes. Points to structured data for transactions and CRUD capabilities. Category management is key.
- **Financial Overview & Insights:** Dashboard requires aggregated data (income, expenses, balance) for the current month, a visual spending chart, and recent transactions. Necessitates data aggregation, calculation, and a charting component.
- **Budgeting & Alerts:** Users can set budgets per category, and alerts trigger when limits are exceeded. Implies a budgeting feature, state tracking, and notification mechanism.

**Non-Functional Requirements:**

- **Performance:** Strict loading (3s) and transaction save (1s) times require efficient processing.
- **Security:** Hashing passwords, encrypted transmission (HTTPS), protected APIs (JWT), and secure data storage are paramount for financial data.
- **Usability:** Intuitive navigation, minimal clicks, and clear dashboard elements emphasize user-friendly design.
- **Scalability:** Architecture must support a growing user base and transaction volume.
- **Maintainability:** Well-structured and documented code is required.
- **Compatibility:** Broad browser compatibility is needed.

**Scale & Complexity:**

- **Project Complexity:** Medium. Emphasis on security, performance, and clean UX adds layers. Budgeting/alert feature adds state management complexity.
- **Primary Technical Domain:** Full-Stack Web Application.
- **Estimated Architectural Components:** Backend API, Database, Frontend Application, Authentication Service.

### Technical Constraints & Dependencies

- **Tech Stack:** React (Frontend), Node.js/Express (Backend), MongoDB (Database), JWT (Authentication).
- **MVP Focus:** Strict adherence to MVP scope.

### Cross-Cutting Concerns Identified

- **Security:** Pervasive across authentication, data storage, and API communication.
- **Performance:** Critical for user experience, especially on dashboard and transaction entry.
- **Usability:** Primary driver for frontend design and interaction patterns.
- **Data Integrity:** Ensuring financial data is accurate and consistently calculated.

## Core Architectural Decisions

### Decision Priority Analysis

**Critical Decisions (Block Implementation):**

- **Authentication Method:** JWT-based stateless authentication.
- **Database Choice:** MongoDB with Mongoose ODM.
- **Backend Framework:** Node.js with Express.js.
- **Frontend Framework:** React.
- **Language:** TypeScript (for both backend and frontend).
- **Security Middleware:** Implement JWT verification middleware for protected routes.
- **API Design:** RESTful principles.

**Important Decisions (Shape Architecture):**

- **Styling Solution:** Tailwind CSS for the frontend.
- **Testing Framework:** Jest for both backend and frontend.
- **State Management (Frontend):** React Context API for global state (Auth, User Settings). Zustand or local component state for feature-specific state. (Decision: Prioritize Context API for Auth, Zustand/local for others to start).
- **Backend Folder Structure:** Standardized structure with config, controllers, middleware, models, routes, services, utils, validators.
- **Frontend Folder Structure:** Standardized structure with components, contexts, hooks, pages, services, styles, types, utils.
- **Project Initialization:** Using Vite for frontend, custom setup for backend.

**Deferred Decisions (Post-MVP):**

- Advanced state management solutions (e.g., Redux if complexity grows).
- Detailed error reporting/logging tools beyond basic handling.
- Advanced caching strategies.
- CI/CD pipeline setup.
- Containerization (Docker).
- Advanced security measures (e.g., rate limiting, input sanitization beyond basic validation).

### Data Architecture

- **Database:** MongoDB
- **ODM:** Mongoose
- **Data Modeling:** Document-based, with schemas for Users, Transactions, and Budgets. User and Transaction collections will be indexed for efficient querying.
- **Data Validation:** Implemented via Mongoose schema validation and backend API validation.
- **Migration Approach:** Not applicable for MVP data structures; changes will be managed via code updates and potential manual data seeding if necessary.
- **Caching Strategy:** Deferred to post-MVP.

### Authentication & Security

- **Authentication Method:** JWT (JSON Web Tokens).
- **Authorization Patterns:** Role-based access control (if needed in future), primarily rely on authenticated user context (`req.user`) from JWT for data ownership checks.
- **Security Middleware:** Custom Express middleware for JWT verification on protected routes.
- **Data Encryption Approach:** HTTPS for data in transit; password hashing (bcrypt) for sensitive data at rest (passwords).
- **API Security Strategy:** JWT for bearer token authentication; input validation; basic rate limiting considered for post-MVP.

### API & Communication Patterns

- **API Design Patterns:** RESTful API adhering to standard HTTP methods and status codes.
- **API Documentation Approach:** Auto-generated documentation (e.g., Swagger/OpenAPI) considered for post-MVP, initial documentation via READMEs and code comments.
- **Error Handling Standards:** Consistent JSON error responses with appropriate HTTP status codes and clear error messages.
- **Rate Limiting Strategy:** Deferred to post-MVP.

### Frontend Architecture

- **State Management Approach:** React Context API for global state (Auth, User Settings). Zustand or local component state for feature-specific state. (Decision: Prioritize Context API for Auth, Zustand/local for others to start).
- **Component Architecture:** Atomic design principles (atoms, molecules, organisms) loosely applied. Components will be organized by feature and reusability.
- **Routing Strategy:** React Router DOM for client-side routing.
- **Performance Optimization:** Code splitting, lazy loading (for pages/components), efficient state updates. Vite handles build optimizations.
- **Bundle Optimization:** Handled by Vite's build process.

### Infrastructure & Deployment

- **Hosting Strategy:** Initial deployment likely on platforms like Vercel (frontend) and Render/Heroku/AWS EC2 (backend) for simplicity. MongoDB Atlas for managed database.
- **CI/CD Pipeline Approach:** Deferred to post-MVP; initial deployments will be manual or semi-automated.
- **Environment Configuration:** Use `.env` files for managing environment-specific variables (API keys, DB URIs, JWT secrets).
- **Monitoring and Logging:** Basic console logging for development; standard Node.js logging libraries (e.g., Winston) considered for post-MVP.
- **Scaling Strategy:** Horizontal scaling of backend instances, managed database scaling (MongoDB Atlas).

### Decision Impact Analysis

**Implementation Sequence:**

1.  **Backend Setup:** Project initialization, TS config, folder structure, basic server setup.
2.  **Authentication:** User model, auth service/controller/routes, JWT setup, password hashing.
3.  **Transaction Management:** Transaction model, service/controller/routes, API endpoints.
4.  **Budget Management:** Budget model, service/controller/routes, API endpoints.
5.  **Dashboard Data Aggregation:** Services/controllers to fetch and aggregate data.
6.  **Frontend Setup:** Vite setup, TS config, folder structure, Tailwind CSS integration.
7.  **Frontend Routing & Layout:** Setup React Router, basic layout components.
8.  **Frontend Auth Integration:** Auth context, login/register pages, API service integration.
9.  **Frontend Transaction Feature:** Transaction form component, API integration.
10. **Frontend Dashboard:** Components for summary, chart, recent transactions, API integration.
11. **Frontend Budgeting & Alerts:** Budget setting UI, alert display.
12. **Testing:** Implement Jest tests alongside feature development.

**Cross-Component Dependencies:**

- Backend API endpoints and JWT auth middleware are prerequisites for frontend auth integration.
- Database models and services are prerequisites for backend API logic.
- Backend API endpoints for transactions/budgets are prerequisites for frontend transaction/budget features.
- Dashboard API endpoints are prerequisites for frontend dashboard components.
- Frontend routing and layout are prerequisites for page implementation.

## Implementation Patterns & Consistency Rules

### Pattern Categories Defined

**Critical Conflict Points Identified:**
15 areas where AI agents might make different choices

### Naming Patterns

**Database Naming Conventions:**

- Collection Naming: Plural, camelCase (e.g., `transactions`, `users`, `budgets`).
- Field Naming: camelCase (e.g., `userId`, `transactionAmount`, `categoryLimit`).
- `_id`: Standard MongoDB `_id` field.
- Timestamps: `createdAt`, `updatedAt` (standard Mongoose).
- Indexes: `idx_<collection>_<field1>_<field2>` (e.g., `idx_transactions_userId_date`).

**API Naming Conventions:**

- RESTful Endpoints: Plural nouns for resources, camelCase for query parameters.
  - Example: `GET /api/v1/transactions?userId=...&month=...`
- Route Parameters: camelCase (e.g., `/transactions/:transactionId`).
- Header Naming: Standard `Authorization: Bearer <token>`, custom headers in PascalCase (e.g., `X-App-Version`).

**Code Naming Conventions (TypeScript):**

- Components: PascalCase (e.g., `TransactionForm`, `DashboardChart`).
- Files: camelCase for `.ts`/`.tsx` files (e.g., `auth.service.ts`, `userContext.tsx`).
- Functions/Methods: camelCase (e.g., `fetchTransactions()`, `handleInputChange()`).
- Variables: camelCase (e.g., `userEmail`, `transactionAmount`).
- Constants: SCREAMING_SNAKE_CASE (e.g., `MAX_TRANSACTION_NOTE_LENGTH`).

### Structure Patterns

**Project Organization:**

- **Backend:** Standard structure as defined in Step 4 (`src/`, `controllers/`, `services/`, etc.). Tests co-located within `tests/` subdirectories mirroring `src/` structure.
- **Frontend:** Standard structure as defined in Step 4 (`src/`, `components/`, `pages/`, `contexts/`, etc.). Tests co-located with components or in `__tests__/` folders.

**File Structure Patterns:**

- Configuration: `.env` files for environment variables. Centralized config loading in `backend/src/config/index.ts`.
- Utilities: Shared helper functions in `backend/src/utils/` and `frontend/src/utils/`.
- Static Assets: In `frontend/public/` and `frontend/src/assets/`.

### Format Patterns

**API Response Formats:**

- Success Response: `{ success: true, data: <payload> }` for GET/POST/PUT, `{ success: true, message: "Operation successful" }` for DELETE or actions without explicit data return.
- Error Response: `{ success: false, error: { status: <HTTP_STATUS_CODE>, message: "<error_description>", details: <optional_validation_errors> } }`

**Data Exchange Formats:**

- JSON Field Naming: camelCase throughout API requests and responses.
- Booleans: `true`/`false`.
- Dates: ISO 8601 strings (e.g., `2023-10-27T10:00:00.000Z`).
- Null Handling: Use `null` explicitly where applicable, avoid undefined in JSON payloads.

### Communication Patterns

**State Management Patterns (Frontend):**

- Global State (Auth, User Settings): React Context API.
- Feature-Specific State: Zustand or local component state.
- Updates: Immutable updates for state objects and arrays.

**Event System Patterns:** (Not strictly required for MVP, but good to define)

- Event Naming: camelCase (e.g., `transactionCreated`, `budgetExceeded`).
- Event Payload: Standardized structure, e.g., `{ type: 'transactionCreated', payload: { transactionData } }`.

### Process Patterns

**Error Handling Patterns:**

- Backend: Centralized error handling middleware to catch exceptions and send consistent JSON error responses. Specific route handlers may catch operational errors.
- Frontend: Global error handler (e.g., via API service or Context) for API errors. Component-level error boundaries for UI rendering issues. User-facing errors should be clear and actionable.

**Loading State Patterns:**

- Consistent naming for loading states (e.g., `isLoading`, `isSaving`, `isFetching`).
- Display visual feedback (spinners, skeletons) during loading states.
- Handle race conditions if multiple requests are in flight.

### Enforcement Guidelines

**All AI Agents MUST:**

- Adhere to the defined naming conventions (camelCase for code/APIs, PascalCase for components, SCREAMING_SNAKE_CASE for constants).
- Use the specified API response and error formats.
- Follow the defined structure for backend and frontend code organization.
- Implement state updates immutably in the frontend.
- Use JWT for authentication as per the defined flow.

**Pattern Enforcement:** Linting rules (ESLint/Prettier) will be configured to enforce many of these patterns (naming, formatting). Code reviews will catch manual adherence.

### Pattern Examples

**Good Example (API):** `POST /api/v1/transactions` with body `{ type: 'expense', amount: 50.00, category: 'Food', date: '2023-10-27T10:00:00.000Z', note: 'Groceries' }` returning `{ success: true, data: { ... } }`.
**Good Example (Frontend State):** `const [transactions, setTransactions] = useState([]);` followed by `setTransactions(prev => [...prev, newTransaction]);` for immutable updates.
**Anti-Patterns:** Using `snake_case` for API fields, inconsistent error response formats, direct mutation of state, defining routes directly in `server.ts` instead of `routes/`.
