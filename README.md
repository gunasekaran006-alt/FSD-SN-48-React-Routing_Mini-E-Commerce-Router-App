# Mini E-Commerce Router App

A single-page React e-commerce application built with **React Router v6+** featuring a persistent Root Layout, nested child routes, API data loading via route loaders, and custom error handling.

## Features

- **Root Layout (`<Outlet />`)**: Shared navigation bar and footer across all pages without re-rendering.
- **Client-Side Navigation (`<NavLink />`)**: Smooth transitions between Home, Products, and Contact pages with active link styling.
- **Route Data Loader (`loader` & `useLoaderData`)**: Fetches live product data from the [FakeStore API](https://fakestoreapi.com/) before rendering the Products page.
- **Error Handling (`errorElement` & `useRouteError`)**: Displays a dedicated fallback page for 404 routes or API fetch failures.

## Tech Stack

- **React** (Vite)
- **React Router DOM** (`createBrowserRouter`, `RouterProvider`)
- **CSS3** (Responsive Flexbox & Grid)
- **FakeStore API**

## Project Structure

```text
src/
├── components/
│   └── Navbar.jsx
├── layouts/
│   └── RootLayout.jsx
├── pages/
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── Contact.jsx
│   └── ErrorPage.jsx
├── App.jsx
├── index.css
└── main.jsx

```

## Getting Started

1. **Clone the repository**
```bash
git clone <your-repository-url>
cd "FSD-SN-48-React-Routing_Mini E-Commerce Router App"

```


2. **Install dependencies**
```bash
npm install

```


3. **Start the development server**
```bash
npm run dev

```


4. **Build for production**
```bash
npm run build

```



## Routes Overview

| Path | Component | Description |
| --- | --- | --- |
| `/` | `Home` | Landing page with hero section and CTA |
| `/products` | `Products` | Displays products fetched via `productsLoader` |
| `/contact` | `Contact` | Interactive contact form |
| `*` | `ErrorPage` | Handles invalid routes (404) and loader errors |

```

```