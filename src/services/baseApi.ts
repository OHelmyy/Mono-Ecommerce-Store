import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

/**
 * Base RTK Query API instance configured for DummyJSON.
 * Feature-specific endpoints are injected in their respective modules.
 */
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://dummyjson.com',
  }),
  tagTypes: ['Product', 'Category'],
  endpoints: () => ({}),
})
