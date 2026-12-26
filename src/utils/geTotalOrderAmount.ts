
import { BoughtProduct } from "../types/userProductDTO";

export const getTotalOrderedAmount = (product: BoughtProduct): number =>
  product.orders.reduce(
    (total, order) =>
      total +
      order.items.reduce((sum, item) => sum + item.quantity, 0),
    0,
  )
;
