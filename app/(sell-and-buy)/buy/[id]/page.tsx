import { ItemDetail } from "@/components/item-detail";
import type { ItemDetail as ItemDetailType } from "@/lib/types";
import { notFound } from "next/navigation";

// 임시 데이터 (나중에 API나 DB에서 가져올 데이터)
const mockItems: Record<string, ItemDetailType> = {
  "1": {
    id: 1,
    title: "구매 아이템 1",
    description: "설명 1",
    incomingItems: [],
    discordLink: "",
    type: "buy",
  },
  "2": {
    id: 2,
    title: "구매 아이템 2",
    description: "설명 2",
    incomingItems: [],
    discordLink: "",
    type: "buy",
  },
  "3": {
    id: 3,
    title: "구매 아이템 3",
    description: "설명 3",
    incomingItems: [],
    discordLink: "",
    type: "buy",
  },
  "4": {
    id: 4,
    title: "구매 아이템 4",
    description: "설명 4",
    incomingItems: [],
    discordLink: "",
    type: "buy",
  },
};

export default async function BuyItemPage({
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
