import { Waterfall, type WaterfallData } from "@roop/ui";

const trace: WaterfallData = [
  {
    value: "checkout",
    label: "POST /checkout",
    start: 0,
    duration: 920,
    children: [
      { value: "auth", label: "auth.verify", start: 12, duration: 64 },
      {
        value: "cart",
        label: "cart.load",
        start: 80,
        duration: 310,
        children: [
          { value: "cart-db", label: "db.query carts", start: 96, duration: 140 },
          { value: "prices", label: "pricing.quote", start: 240, duration: 136 },
        ],
      },
      { value: "payment", label: "payments.charge", start: 400, duration: 470 },
      { value: "email", label: "email.enqueue", start: 880, duration: 30 },
    ],
  },
];

export default function WaterfallDemo() {
  return <Waterfall aria-label="Checkout trace" items={trace} defaultExpanded={["checkout"]} />;
}
