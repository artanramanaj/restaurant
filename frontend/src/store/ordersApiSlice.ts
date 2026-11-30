import { apiSlice } from "./apiSlice";
import type { GuestOrderRef } from "@/utils/guestOrders";
type TotalCategoryResponse = {
  total: number;
};

export type OrderItem = {
  _id: string;
  product: string;
  name: string;
  image: string;
  price: number;
  quantity: number;
};

export type CustomerOrder = {
  _id: string;
  items: OrderItem[];
  totalPrice: number;
  paymentMethod: string;
  status: "pending" | "confirmed" | "delivered" | "taken" | "cancelled";
  orderType: "delivery" | "takeaway";
  customer?: { name?: string; phone?: string };
  deliveryAddress?: { street?: string; city?: string; phone?: string } | null;
  createdAt: string;
};

type MyOrdersResponse = {
  orders: CustomerOrder[];
  pagination: { total: number; pages: number; page: number };
};
const ordersApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getOrders: builder.query({
      query: (params?: { limit?: number; page?: number }) => {
        if (!params) return "/orders";

        const { limit, page } = params;

        const query = new URLSearchParams();

        if (limit) query.append("limit", String(limit));
        if (page) query.append("page", String(page));

        return `/orders?${query.toString()}`;
      },
      providesTags: ["Order"],
    }),

    getOrder: builder.query({
      query: (id) => `/orders/${id}`,
      providesTags: ["Order"],
    }),
    createOrder: builder.mutation({
      query: (newOrder) => ({
        url: "/orders",
        method: "POST",
        body: newOrder,
      }),
      invalidatesTags: ["Order"],
    }),
    getTotalOrders: builder.query<TotalCategoryResponse, void>({
      query: () => `/orders/total`,
      providesTags: ["Order"],
    }),
    updateOrderStatus: builder.mutation({
      query: ({ id, status }) => ({
        url: `/orders/${id}/status`,
        method: "PUT",
        body: { status },
      }),
      invalidatesTags: ["Order"],
    }),
    deleteOrder: builder.mutation({
      query: (id) => ({
        url: `/orders/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Order"],
    }),
    getMyOrders: builder.query<
      MyOrdersResponse,
      { limit?: number; page?: number }
    >({
      query: ({ limit = 5, page = 1 }) =>
        `/orders/my?limit=${limit}&page=${page}`,
      providesTags: ["Order"],
    }),
    getGuestOrders: builder.query<
      { orders: CustomerOrder[] },
      GuestOrderRef[]
    >({
      query: (orders) => ({
        url: "/orders/guest",
        method: "POST",
        body: { orders },
      }),
      providesTags: ["Order"],
    }),
    claimGuestOrders: builder.mutation<{ claimed: number }, GuestOrderRef[]>({
      query: (orders) => ({
        url: "/orders/claim",
        method: "POST",
        body: { orders },
      }),
      invalidatesTags: ["Order"],
    }),
  }),
});

export const {
  useGetOrdersQuery,
  useGetOrderQuery,
  useCreateOrderMutation,
  useDeleteOrderMutation,
  useGetTotalOrdersQuery,
  useUpdateOrderStatusMutation,
  useGetMyOrdersQuery,
  useGetGuestOrdersQuery,
  useClaimGuestOrdersMutation,
} = ordersApiSlice;
