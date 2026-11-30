import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import type { RootState } from "@/store/store";
import {
  useGetMyOrdersQuery,
  useGetGuestOrdersQuery,
} from "@/store/ordersApiSlice";
import { getGuestOrders } from "@/utils/guestOrders";
import { Spinner, Paggination, MyOrderCard } from "@/components";

const LIMIT = 5;

const MyOrders = () => {
  const { t } = useTranslation();
  const { userInfo } = useSelector((state: RootState) => state.auth);
  const isGuest = !userInfo;
  const [page, setPage] = useState(1);

  const guestRefs = useMemo(() => getGuestOrders(), []);

  const myOrders = useGetMyOrdersQuery(
    { page, limit: LIMIT },
    { skip: isGuest, refetchOnMountOrArgChange: true },
  );
  const guestOrders = useGetGuestOrdersQuery(guestRefs, {
    skip: !isGuest || guestRefs.length === 0,
    refetchOnMountOrArgChange: true,
  });

  const query = isGuest ? guestOrders : myOrders;
  const orders = (isGuest ? guestOrders.data?.orders : myOrders.data?.orders) ?? [];
  const pagination = myOrders.data?.pagination;

  return (
    <section className="min-h-screen bg-light-red py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight">
            {t("myOrders.title")}
          </h1>
          <p className="text-gray-400 text-sm mt-1">{t("myOrders.subtitle")}</p>
        </div>

        {isGuest && (
          <div className="mb-6 rounded-2xl border border-primary/20 bg-white px-5 py-4 text-sm text-gray-600">
            {t("myOrders.guestBanner")}{" "}
            <Link to="/login" className="font-semibold text-primary underline">
              {t("myOrders.guestBannerLink")}
            </Link>{" "}
            {t("myOrders.guestBannerSuffix")}
          </div>
        )}

        {query.isLoading || query.isFetching ? (
          <Spinner />
        ) : query.isError ? (
          <p className="text-center text-sm text-red-500">
            {t("myOrders.loadError")}
          </p>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center shadow-sm border border-gray-100">
            <p className="text-4xl mb-3">🍕</p>
            <p className="text-gray-500 mb-5">{t("myOrders.empty")}</p>
            <Link
              to="/"
              className="inline-block bg-primary text-white font-bold px-6 py-3 rounded-xl text-sm tracking-widest uppercase hover:opacity-90 transition-opacity"
            >
              {t("myOrders.browseMenu")}
            </Link>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {orders.map((order) => (
              <MyOrderCard key={order._id} order={order} />
            ))}
          </div>
        )}

        {!isGuest && pagination && pagination.pages > 1 && (
          <div className="mt-8 flex justify-center overflow-x-auto">
            <Paggination
              page={page}
              limit={LIMIT}
              pages={pagination.pages}
              newPage={setPage}
              productLength={orders.length}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default MyOrders;
