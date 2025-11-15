export type ItemType = "sell" | "buy";

export type ItemCategory = "설계도" | "총기" | "총기 모드" | "아이템";

interface TradeItem {
  itemName: string;
  itemCount: number;
}

export interface ItemDetail {
  id: number;
  title: string;
  description?: string;
  tradeItems?: TradeItem[];
  discordLink?: string;
  type: ItemType;
  count?: number;
  createdAt?: string;
  category?: ItemCategory;
  itemState?: "active" | "sold" | "hidden";
}
