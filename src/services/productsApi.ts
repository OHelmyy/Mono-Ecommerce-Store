import { baseApi } from './baseApi'
import type { Category, Product, ProductsResponse } from '../types/product'

export interface ProductQueryParams {
  limit?: number
  skip?: number
  sortBy?: 'price' | 'title' | 'rating'
  order?: 'asc' | 'desc'
}

export const FASHION_CATEGORIES = new Set([
  'mens-shirts',
  'mens-shoes',
  'mens-watches',
  'womens-dresses',
  'womens-shoes',
  'womens-watches',
  'womens-bags',
  'womens-jewellery',
  'sunglasses',
  'tops',
])

function buildQueryString(params?: ProductQueryParams | void): string {
  const searchParams = new URLSearchParams()
  searchParams.set('limit', String(params?.limit ?? 12))
  searchParams.set('skip', String(params?.skip ?? 0))
  if (params?.sortBy) searchParams.set('sortBy', params.sortBy)
  if (params?.order) searchParams.set('order', params.order)
  return searchParams.toString()
}

function sortProducts(
  products: Product[],
  sortBy?: ProductQueryParams['sortBy'],
  order?: ProductQueryParams['order'],
): Product[] {
  if (!sortBy) return products
  const dir = order === 'desc' ? -1 : 1
  return [...products].sort((a, b) => {
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title) * dir
    }
    return (a[sortBy] - b[sortBy]) * dir
  })
}

export const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<ProductsResponse, ProductQueryParams | void>({
      query: () => '/products?limit=200&skip=0',
      transformResponse: (
        response: ProductsResponse,
        _meta,
        params,
      ): ProductsResponse => {
        const limit = params?.limit ?? 12
        const skip = params?.skip ?? 0
        const fashionOnly = response.products.filter((p) =>
          FASHION_CATEGORIES.has(p.category),
        )
        const sorted = sortProducts(fashionOnly, params?.sortBy, params?.order)
        return {
          products: sorted.slice(skip, skip + limit),
          total: sorted.length,
          skip,
          limit,
        }
      },
      providesTags: ['Product'],
    }),

    getProductById: builder.query<Product, number | string>({
      query: (id) => `/products/${id}`,
      providesTags: ['Product'],
    }),

    getCategories: builder.query<Category[], void>({
      query: () => '/products/categories',
      transformResponse: (categories: Category[]) =>
        categories.filter((cat) => FASHION_CATEGORIES.has(cat.slug)),
      providesTags: ['Category'],
    }),

    getProductsByCategory: builder.query<
      ProductsResponse,
      { category: string } & ProductQueryParams
    >({
      query: ({ category, ...params }) =>
        `/products/category/${encodeURIComponent(category)}?${buildQueryString(params)}`,
      providesTags: ['Product'],
    }),

    searchProducts: builder.query<
      ProductsResponse,
      { q: string } & ProductQueryParams
    >({
      query: ({ q, ...params }) => {
        const qs = buildQueryString(params)
        return `/products/search?q=${encodeURIComponent(q)}&${qs}`
      },
      transformResponse: (response: ProductsResponse): ProductsResponse => {
        const fashionOnly = response.products.filter((p) =>
          FASHION_CATEGORIES.has(p.category),
        )
        return {
          ...response,
          products: fashionOnly,
          total: fashionOnly.length,
        }
      },
      providesTags: ['Product'],
    }),
  }),
})

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useGetCategoriesQuery,
  useGetProductsByCategoryQuery,
  useSearchProductsQuery,
} = productsApi
