import { baseApi } from './baseApi'
import type { ProductsResponse } from '../types/product'

interface GetProductsParams {
  limit?: number
  skip?: number
}

export const productsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<ProductsResponse, GetProductsParams | void>({
      query: (params) => {
        const limit = params?.limit ?? 12
        const skip = params?.skip ?? 0
        return `/products?limit=${limit}&skip=${skip}`
      },
      providesTags: ['Product'],
    }),
  }),
})

export const { useGetProductsQuery } = productsApi
