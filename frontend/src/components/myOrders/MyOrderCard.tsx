import { useTranslation } from "react-i18next";
import type { CustomerOrder } from "@/store/ordersApiSlice";

const statusStyles: Record<CustomerOrder["status"], string> = {
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  confirmed: "bg-blue-50 text-blue-700 border-blue-200",
  delivered: "bg-green-50 text-green-700 border-green-200",
  taken: "bg-green-50 text-green-700 border-green-200",
  cancelled: "bg-gray-100 text-gray-500 border-gray-200",
};

const statusDot: Record<CustomerOrder["status"], string> = {
  pending: "bg-amber-500",
  confirmed: "bg-blue-500",
  delivered: "bg-green-500",
  taken: "bg-green-500",
  cancelled: "bg-gray-400",
};

type Props = { order: CustomerOrder };

const MyOrderCard = ({ order }: Props) => {
  const { t, i18n } = useTranslation();
  const {
    _id,
    createdAt,
    status,
    orderType,
    items,
    totalPrice,
    deliveryAddress,
    customer,
  } = order;
  const phone = customer?.phone || deliveryAddress?.phone;

  const shortId = `#${_id.slice(-8).toUpperCase()}`;
  const date = new Date(createdAt).toLocaleString(
    i18n.language.startsWith("sq") ? "sq-AL" : "en-GB",
    { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" },
  );

  return (
    <article className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 p-5 border-b border-gray-100">
        <div>
          <p className="text-[11px] font-bold tracking-widest uppercase text-gray-400">
            {t("myOrders.order")}
          </p>
          <h2 className="text-lg font-bold text-gray-900">{shortId}</h2>
          <p className="text-xs text-gray-400 mt-0.5">
            {t("myOrders.placedOn")} {date}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-gray-600 bg-gray-50 border border-gray-200 rounded-full px-3 py-1">
            {orderType === "delivery" ? "🚗" : "🏠"}{" "}
            {t(`myOrders.orderType.${orderType}`)}
          </span>
          <span
            className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide border rounded-full px-3 py-1 ${statusStyles[status] ?? statusStyles.pending}`}
          >
            <span
              className={`w-2 h-2 rounded-full ${statusDot[status] ?? statusDot.pending}`}
            />
            {t(`myOrders.status.${status}`, { defaultValue: status })}
          </span>
        </div>
      </div>

      {/* Items */}
      <ul className="flex flex-col gap-3 p-5">
        {items.map((item) => (
          <li key={item._id} className="flex items-center gap-3">
            <img
              src={item.image}
              alt={item.name}
              className="w-12 h-12 rounded-xl object-cover border border-gray-100 shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-800 truncate">
                {item.name}
              </p>
              <p className="text-xs text-gray-400">
                x{item.quantity} · €{item.price.toFixed(2)}
              </p>
            </div>
            <p className="text-sm font-bold text-gray-700">
              €{(item.price * item.quantity).toFixed(2)}
            </p>
          </li>
        ))}
      </ul>

      {/* Footer */}
      <div className="flex flex-wrap items-end justify-between gap-3 px-5 py-4 bg-light-red/60 border-t border-gray-100">
        <div className="text-xs text-gray-500">
          {orderType === "delivery" && deliveryAddress?.street ? (
            <>
              <p className="font-bold uppercase tracking-widest text-[10px] text-gray-400">
                📍 {t("myOrders.deliveryAddress")}
              </p>
              <p className="mt-0.5">
                {deliveryAddress.street}, {deliveryAddress.city}
                {phone && ` · ${phone}`}
              </p>
            </>
          ) : (
            <p>💵 {t("myOrders.payment")}</p>
          )}
        </div>
        <div className="text-right">
          <p className="text-[11px] font-bold tracking-widest uppercase text-gray-400">
            {t("myOrders.total")}
          </p>
          <p className="text-xl font-bold text-primary">
            €{totalPrice.toFixed(2)}
          </p>
        </div>
      </div>
    </article>
  );
};

export default MyOrderCard;
