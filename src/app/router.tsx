import { createBrowserRouter } from 'react-router'
import { MainLayout } from '../components/layout/MainLayout'
import { HomePage } from '../pages/HomePage'
import { PlaceholderPage } from '../pages/PlaceholderPage'
import { ProductDetailsPage } from '../pages/ProductDetailsPage'
import { ShopPage } from '../pages/ShopPage'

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
        path: 'collections',
        element: (
          <PlaceholderPage
            title="Collections"
            description="Curated seasonal collections and editorial edits."
          />
        ),
      },
      {
        path: 'about',
        element: (
          <PlaceholderPage
            title="About MONO"
            description="Everyday pieces. Distinctive living. Independent fashion & lifestyle studio."
          />
        ),
      },
      {
        path: 'wishlist',
        element: (
          <PlaceholderPage
            title="Wishlist"
            description="Saved items will be persisted in Redux and LocalStorage in Phase 6."
          />
        ),
      },
      {
        path: 'cart',
        element: (
          <PlaceholderPage
            title="Shopping Bag"
            description="Your shopping bag and order summary will be built in Phase 6."
          />
        ),
      },
      {
        path: 'checkout',
        element: (
          <PlaceholderPage
            title="Checkout"
            description="Demo checkout flow will be built in Phase 7."
          />
        ),
      },
      {
        path: 'order-confirmation',
        element: (
          <PlaceholderPage
            title="Order Confirmation"
            description="Demo order confirmation details will be built in Phase 7."
          />
        ),
      },
      {
        path: 'orders',
        element: (
          <PlaceholderPage
            title="Order History"
            description="Local demo order history will be built in Phase 7."
          />
        ),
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
