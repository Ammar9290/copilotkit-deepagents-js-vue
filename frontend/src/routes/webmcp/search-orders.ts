// ADDED: the WebMCP page calls `searchOrders(status)` in both snippets and never
// defines it. A stand-in with fixed sample orders, so the handler has something to return.
const ORDERS = [
  { id: "A-1001", status: "open", item: "Desk lamp" },
  { id: "A-1002", status: "shipped", item: "Office chair" },
  { id: "A-1003", status: "delivered", item: "Monitor arm" },
  { id: "A-1004", status: "open", item: "USB-C hub" },
];

export async function searchOrders(status: "open" | "shipped" | "delivered") {
  return ORDERS.filter((o) => o.status === status);
}
