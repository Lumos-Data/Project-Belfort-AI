# Architecture Project B

Please concretize your architecture here:

## Miro Link for Visuals

https://miro.com/welcomeonboard/Q1FDdlFnM1NnU2xtNUpMaUVGK2diNURKbEd1dEJoMWZQNEZaWkc1Qjd5MkZ2M2VJQVFiZjF3dkhyajdEekdjOXZ5UGx4T1NyUlRSOXBpUmNUUlE1TnZvZ2I0WEhQaDhYU1h4RzFXNkFISWZvVFBzQ2gwRGx3djlXUVF1VWNCTjRyVmtkMG5hNDA3dVlncnBvRVB2ZXBnPT0hdjE=?share_link_id=363137691718

## Frontend

| Component | Choice | Justification |
| --- | --- | --- |
| Language | Java Script | Easier to use than TS |
| Framework | React (w/ Vite for bundling) | Fast dev server, ESBuild, quick setup |
| Routing | React Router | SPA navigation across tabs (Chat, Dashboard, Stocks) |
| State Management | Zustand (lightweight) and React Context | Scalable yet simple state, avoids Redux boilerplate |
| Async Handling | React Query (TanStack Query) | Handles caching, background updates, and API syncing |
| Styling | Tailwind CSS + ShadCN UI | Utility-first, component-ready, rapid prototyping |
| Charts | Recharts | Clean and interactive charts, easy integration |
| Auth | MSAL.js (for Azure AD B2C integration) | Native support for Azure authentication in frontend |
| Component Lib | ShadCN UI (based on Radix UI + Tailwind) | Aesthetic, accessible UI components |

![Bildschirm­foto 2025-04-09 um 19.38.26.png](Architecture%20Project%20B%201cd4b0c3c69e80fda8fefa3debf6ab68/Bildschirmfoto_2025-04-09_um_19.38.26.png)

Architecture

## **API Endpoints**

| **HTTP
Method** | **API Endpoint** | **Request** | **Response** | **Description** | **Can be done by agent?** |
| --- | --- | --- | --- | --- | --- |
| POST | /auth/register | - email
- password
- name |  |  | ❌ |
| POST | /auth/login | - email
- password | - access_token
(- refresh_token) |  | ❌ |
| POST | /transactions/buy | - product ID (e.g. ID of stock)
- nrOfItems | - old cash amount
- new cash amount |  | ✅ |
| POST | /transactions/sell | - product ID
- quantity | - old cash amount
- new cash amount |  | ✅ |
| GET | /transactions |  | [{ transaction }] | See all my transcations | ✅ |
| GET | /products |  |  | See all available products, e.g. stocks | ✅ |
| GET | /products/:id?timeline=true/false |  | - product ID
- product type (STOCK, ETF)
- name
- issuer (company)
- industry
- currentPrice
(- timeline price information) | Get detailed information about product | ✅ |
| GET | /balance |  | - cash amount
- invested amount (array of all my bought products with quantity and price) | Get balance information | ✅ |
| POST | /balance/withdraw | - IBAN
- BIC |  | Withdraw money from cash amount to IBAN | ❌ |

## Example File Structure:

```jsx
src/
├── assets/                 # Images, logos, static files
├── components/             # Shared UI components (Navbar, Card, Chart)
├── features/               # Feature-based structure (chat, dashboard, portfolio)
│   ├── chat/
│   ├── portfolio/
│   ├── stocks/
├── hooks/                  # Custom React hooks (useAuth, usePortfolio)
├── services/               # API clients (portfolioService, stockService)
├── state/                  # Zustand stores & global context
├── utils/                  # Helpers, formatters, mappers
├── App.tsx                 # Entry point, routing setup
├── main.tsx                # Vite bootstrap
└── tailwind.config.ts      # Tailwind configuration
```

## 🎨 Styling Strategy

| Aspect | Tooling | Notes |
| --- | --- | --- |
| Base CSS | Tailwind CSS | Utility-first, scoped classes |
| Component Styling | ShadCN UI | Pre-styled components, Tailwind-compatible |
| Theming | Tailwind + CSS vars |  |
|  |  |  |

## UI Pages (Add more if needed)

| Route | Description |
| --- | --- |
| `/chat` | Interface to interact with agent layer |
| `/dashboard` | Portfolio summary with real-time charts |
| `/portfolio` | Editable list of stock holdings |
| `/stocks/:symbol` | Company info & stock details page |