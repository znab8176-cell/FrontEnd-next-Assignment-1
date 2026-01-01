# Elite Men's Fashion - Next.js Application

A modern e-commerce application for men's fashion built with Next.js.

## Features

- User authentication (login/register)
- Product management
- Shopping collections
- Blog section
- Contact form
- Responsive design

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env.local` file in the root directory (optional, for API configuration):
```
NEXT_PUBLIC_API_BASE=http://localhost:5000
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                 # Next.js App Router pages
│   ├── layout.jsx      # Root layout
│   ├── page.jsx        # Home page (redirects)
│   ├── login/          # Login page
│   ├── dashboard/      # Dashboard page
│   └── ...             # Other pages
├── components/         # React components
├── context/            # React context (AuthContext)
├── styles/            # Global styles
└── public/            # Static assets
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Technologies Used

- Next.js 15
- React 19
- CSS Modules
- Boxicons

## Notes

- The backend API endpoints are configured via `NEXT_PUBLIC_API_BASE` environment variable
- Authentication state is managed via localStorage
- All pages are client-side rendered (using 'use client' directive)

