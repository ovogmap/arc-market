import { ItemDetail } from "@/components/item-detail";
import type { ItemDetail as ItemDetailType } from "@/lib/types";
import { notFound } from "next/navigation";

// 임시 데이터 (나중에 API나 DB에서 가져올 데이터)
const mockItems: Record<string, ItemDetailType> = {
  "1": {
    id: 1,
    title: "아이템 1",
    description: "설명 1",
    incomingItems: [],
    discordLink: "",
    type: "sell",
  },
  "2": {
    id: 2,
    title: "아이템 2",
    description: "설명 2",
    incomingItems: [],
    discordLink: "",
    type: "sell",
  },
  "3": {
    id: 3,
    title: "아이템 3",
    description: "설명 3",
    incomingItems: [],
    discordLink: "",
    type: "sell",
  },
  "4": {
    id: 4,
    title: "아이템 4",
    description: "설명 4",
    incomingItems: [],
    discordLink: "",
    type: "sell",
  },
  "5": {
    id: 5,
    title: "아이템 5",
    description: "설명 5",
    incomingItems: [],
    discordLink: "",
    type: "sell",
  },
  "6": {
    id: 6,
    title: "아이템 6",
    description: "설명 6",
    incomingItems: [],
    discordLink: "",
    type: "sell",
  },
};

export default async function SellItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = mockItems[id];

  if (!item) {
    notFound();
  }

  return <ItemDetail item={item} />;
}
