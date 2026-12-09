
// 1. Literal types
type Currency = "INR" | "USD";

// 2. Discriminated union (the "method" field is the tag)
type Payment =
  | { method: "card"; cardNumber: string }
  | { method: "upi"; upiId: string }
  | { method: "cash" };

// 3. Intersection type: Payment AND an amount
type Order = Payment & { amount: number; currency: Currency };

// 4. Union type + narrowing with typeof
function formatAmount(value: number | string): string {
  if (typeof value === "number") {
    return value.toFixed(2);       // here value is a number
  }
  return value;                    // here value is a string
}

// 5. never + exhaustive checking
function assertNever(x: never): never {
  throw new Error("Unhandled case: " + JSON.stringify(x));
}

// 6. Narrowing a discriminated union with switch
function describe(order: Order): string {
  const total = `${order.currency} ${formatAmount(order.amount)}`;
  switch (order.method) {
    case "card": return `${total} paid by card ending ${order.cardNumber.slice(-4)}`;
    case "upi":  return `${total} paid via UPI (${order.upiId})`;
    case "cash": return `${total} paid in cash`;
    default:     return assertNever(order);
  }
}

// 7. Type predicate: checks unknown data safely
function isOrder(x: unknown): x is Order {
  return typeof x === "object" && x !== null && "method" in x && "amount" in x;
}

// 8. unknown vs any
const fromServer: unknown = JSON.parse('{"method":"upi","upiId":"asha@okbank","amount":500,"currency":"INR"}');
// fromServer.amount;   // ❌ not allowed: unknown must be checked first

const orders: Order[] = [
  { method: "card", cardNumber: "1234567812345678", amount: 1200, currency: "INR" },
  { method: "cash", amount: 50, currency: "USD" },
];

for (const o of orders) console.log(describe(o));

if (isOrder(fromServer)) {
  console.log(describe(fromServer));   // ✅ safe after the check
}

console.log(formatAmount("Free"));