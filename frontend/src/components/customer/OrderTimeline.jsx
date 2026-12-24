const ORDER_STEPS = [
  { key: "PENDING", label: "Order placed" },
  { key: "CONFIRMED", label: "Confirmed" },
  { key: "PACKING", label: "Preparing" },
  { key: "READY_FOR_DELIVERY", label: "Ready for delivery" },
  { key: "OUT_FOR_DELIVERY", label: "Out for delivery" },
  { key: "DELIVERED", label: "Delivered" }
];

const orderMessages = {
  PENDING: "Your order is waiting for confirmation.",
  CONFIRMED: "Your order is confirmed.",
  PACKING: "Your order is being prepared.",
  READY_FOR_DELIVERY: "Your order is ready for delivery.",
  OUT_FOR_DELIVERY: "Your rider is on the way.",
  DELIVERED: "Order delivered.",
  CANCELLED: "This order was cancelled. If payment was not completed, no delivery will be attempted."
};

export function getOrderStatusMessage(status) {
  return orderMessages[status] || "Your order is being updated.";
}

export function OrderTimeline({ status, compact = false }) {
  if (status === "CANCELLED") {
    return (
      <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
        {getOrderStatusMessage(status)}
      </div>
    );
  }

  const currentIndex = ORDER_STEPS.findIndex((step) => step.key === status);

  return (
    <div className={compact ? "mt-4" : "mt-5"}>
      <p className="font-semibold text-ink">{getOrderStatusMessage(status)}</p>
      <ol className="mt-4">
        {ORDER_STEPS.map((step, index) => {
          const isDone = currentIndex >= index;
          const isCurrent = currentIndex === index;
          const isLast = index === ORDER_STEPS.length - 1;

          return (
            <li
              key={step.key}
              aria-current={isCurrent ? "step" : undefined}
              className={`relative flex gap-3 ${isLast ? "" : compact ? "pb-3" : "pb-5"}`}
            >
              {isLast ? null : (
                <span
                  aria-hidden="true"
                  className={`absolute left-[7px] top-3 h-full w-0.5 ${currentIndex > index ? "bg-brand-500" : "bg-slate-300"}`}
                />
              )}
              <span
                aria-hidden="true"
                className={`relative mt-0.5 h-4 w-4 shrink-0 rounded-full border-2 ${
                  isCurrent ? "border-ink bg-tag" : isDone ? "border-brand-500 bg-brand-500" : "border-slate-400 bg-white"
                }`}
              />
              <span className={`text-sm leading-5 ${isCurrent ? "font-bold text-ink" : isDone ? "font-medium text-ink" : "text-slate-600"}`}>
                {step.label}
                {isDone && !isCurrent ? <span className="sr-only"> (done)</span> : null}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
