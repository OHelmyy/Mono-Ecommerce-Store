import { createBrowserRouter } from 'react-router'
import { MainLayout } from '../components/layout/MainLayout'
import { AboutPage } from '../pages/AboutPage'
import { CartPage } from '../pages/CartPage'
import { CheckoutPage } from '../pages/CheckoutPage'
import { ClientCarePage } from '../pages/ClientCarePage'
import { HomePage } from '../pages/HomePage'
import { OrderConfirmationPage } from '../pages/OrderConfirmationPage'
import { OrdersPage } from '../pages/OrdersPage'
import { PlaceholderPage } from '../pages/PlaceholderPage'
import { ProductDetailsPage } from '../pages/ProductDetailsPage'
import { ShopPage } from '../pages/ShopPage'
import { WishlistPage } from '../pages/WishlistPage'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: 'shop',
        element: <ShopPage />,
      },
      {
        path: 'product/:id',
        element: <ProductDetailsPage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: 'shipping',
        element: (
          <ClientCarePage
            eyebrow="Client Care"
            title="Shipping & Returns"
            sections={[
              {
                heading: 'Complimentary Express Shipping',
                body: 'All orders over $200 qualify for complimentary express delivery. Standard orders ship within 1–2 business days.',
              },
              {
                heading: '30-Day Returns',
                body: 'Unworn pieces with original tags may be returned or exchanged within 30 days of delivery.',
              },
            ]}
          />
        ),
      },
      {
        path: 'size-guide',
        element: (
          <ClientCarePage
            eyebrow="Client Care"
            title="Size & Fit Guide"
            sections={[
              {
                heading: 'Architectural Silhouettes',
                body: 'Our outerwear and knitwear are cut with a relaxed, boxy proportion. Take your normal size for the intended drape.',
              },
              {
                heading: 'Tailored Pieces',
                body: 'Shirts and trousers follow standard EU/US sizing. If you are between sizes, we recommend sizing up.',
              },
            ]}
          />
        ),
      },
      {
        path: 'material-care',
        element: (
          <ClientCarePage
            eyebrow="Client Care"
            title="Material Care"
            sections={[
              {
                heading: 'Organic Cotton & Linen',
                body: 'Machine wash cold on a gentle cycle with mild detergent. Reshape and dry flat away from direct heat.',
              },
              {
                heading: 'Wool & Leather',
                body: 'Air wool garments between wears and dry clean when needed. Condition vegetable-tanned leather with a soft dry cloth.',
              },
            ]}
          />
        ),
      },
      {
        path: 'contact',
        element: (
          <ClientCarePage
            eyebrow="Client Care"
            title="Contact Studio"
            sections={[
              {
                heading: 'Studio Inquiries',
                body: 'This is a portfolio demo store built by Omar Helmy. For project inquiries, reach out via GitHub or LinkedIn.',
              },
              {
                heading: 'Studio Location',
                body: 'Cairo, Egypt — Demo storefront hours: Monday to Friday, 09:00–18:00.',
              },
            ]}
          />
        ),
      },
      {
        path: 'wishlist',
        element: <WishlistPage />,
      },
      {
        path: 'cart',
        element: <CartPage />,
      },
      {
        path: 'checkout',
        element: <CheckoutPage />,
      },
      {
        path: 'order-confirmation',
        element: <OrderConfirmationPage />,
      },
      {
        path: 'orders',
        element: <OrdersPage />,
      },
      {
        path: '*',
        element: (
          <PlaceholderPage
            title="404 — Page Not Found"
            description="The page you are looking for does not exist or has been moved."
          />
        ),
      },
    ],
  },
])
