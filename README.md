# My Remix Store - E-commerce Application

A modern e-commerce store built with React Router v7, Tailwind CSS, and mobile-first responsive design.

## Features

- 🛍️ Complete e-commerce functionality
- 📱 Mobile-responsive design
- 🛒 Shopping cart with localStorage persistence
- 🎨 Tailwind CSS with custom design system
- 🚀 React Router v7 for navigation
- 📦 Product grid with filtering and sorting
- 🔍 Product detail pages
- � Pagination for product listings
- ⚡️ Hot Module Replacement (HMR)
- 🎯 FakeStore API integration

## Project Structure

- **HomePage**: Product listing with filters, sorting, and pagination
- **ProductDetailPage**: Individual product view with add to cart functionality
- **CartPage**: Shopping cart management with quantity controls
- **Header**: Navigation with cart badge and mobile menu

## Design System

- **Font**: Inter font family
- **Primary Color**: #1F3044 (custom-dark-blue)
- **Typography**: Custom font sizes (15px, 16px, 24px, 28px, 32px)
- **Responsive**: Mobile-first approach with Tailwind breakpoints

## Getting Started

### Installation

Install the dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Your application will be available at `http://localhost:5173`.

## Features Overview

### 🏠 HomePage

- Product grid layout (responsive: 1 col mobile, 2 cols tablet, 3 cols desktop)
- Category filtering with checkboxes
- Price sorting (low to high, high to low)
- Pagination with custom styled controls
- Real-time results counter

### 📱 Product Detail Page

- Full product information display
- Add to cart functionality with feedback
- Responsive layout (stacked on mobile, side-by-side on desktop)
- Product image and description

### 🛒 Shopping Cart

- View all cart items with images
- Quantity controls (increase/decrease)
- Remove items functionality
- Cart summary with subtotal, shipping, and total
- Promo code input section
- Responsive cart layout

### 🧭 Navigation

- Header with logo and cart icon
- Cart badge showing item count
- Mobile hamburger menu
- Responsive navigation

## API Integration

The application uses the [FakeStore API](https://fakestoreapi.com/) for product data:

- Product listings
- Product details
- Categories

## Local Storage

Cart data is persisted in browser localStorage:

- Cart items persist across browser sessions
- Real-time cart updates across components
- Automatic cart count updates in header

## Building for Production

Create a production build:

```bash
npm run build
```

## Deployment

### Docker Deployment

To build and run using Docker:

```bash
docker build -t my-app .

# Run the container
docker run -p 3000:3000 my-app
```

The containerized application can be deployed to any platform that supports Docker, including:

- AWS ECS
- Google Cloud Run
- Azure Container Apps
- Digital Ocean App Platform
- Fly.io
- Railway

### DIY Deployment

If you're familiar with deploying Node applications, the built-in app server is production-ready.

Make sure to deploy the output of `npm run build`

```
├── package.json
├── package-lock.json (or pnpm-lock.yaml, or bun.lockb)
├── build/
│   ├── client/    # Static assets
│   └── server/    # Server-side code
```

## Styling

This project uses [Tailwind CSS](https://tailwindcss.com/) with custom configuration:

### Custom Configuration

- **Extended font sizes**: 15px, 16px, 24px, 28px, 32px
- **Custom colors**: #1F3044 (custom-dark-blue)
- **Inter font family**: Primary typography
- **Responsive breakpoints**: Mobile-first design

### Design Implementation

- Pixel-perfect implementation based on Figma designs
- Consistent spacing and typography
- Mobile-responsive layouts
- Custom pagination styling
- Interactive hover states

## File Structure

```
app/
├── components/
│   └── Header.jsx          # Navigation header with cart
├── routes/
│   ├── HomePage.jsx        # Product listing page
│   ├── ProductDetailPage.jsx # Individual product view
│   └── CartPage.jsx        # Shopping cart management
├── app.css                 # Global styles
├── root.tsx                # Root layout
└── routes.ts               # Route configuration
```

## Version Control

This project is managed with Git version control:

- Initial commit: React Router template setup
- Main commit: Complete e-commerce implementation
- All features committed and ready for deployment

---

Built with ❤️ using React Router v7, Tailwind CSS, and modern web technologies.
