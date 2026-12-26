import { Prisma } from "@prisma/client";
import { Status } from "./status";

type SaleStatsGroup = {
  order: {
    status: Status;
  };
  price: Prisma.Decimal;
  quantity: number;
};

export const saleStats = (items: SaleStatsGroup[]) => {
  const stats = items.reduce((acc, item) => {
    const status = item.order.status;
    if (!acc[status]) acc[status] = 0;
    acc[status] += 1;
    return acc;
  }, { PENDING: 0, APPROVED: 0, REJECTED: 0 } as Record<string, number>);

  return {
    total: items.length,
    status: stats
  };
};