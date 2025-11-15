import { ItemCard } from "@/components/item-card";
import type { ItemDetail } from "@/lib/types";
import ListPageLayout from "../_block/list-page-layout";

// 임시 데이터 (나중에 API나 DB에서 가져올 데이터)
const mockItems: ItemDetail[] = [
  {
    id: 1,
    title: "엔빌 설계도",
    description: "엔빌 설계도 팜",
    tradeItems: [
      { itemName: "마크3 생존자", itemCount: 1 },
      { itemName: "일 토로 설계도", itemCount: 1 },
      { itemName: "소음기2", itemCount: 1 },
    ],
    type: "sell",
    count: 10,
    createdAt: "2025-11-16",
    category: "아이템",
    itemState: "active",
  },
  {
    id: 2,
    title: "아이템 2",
    description: "설명 2",
    tradeItems: [
      { itemName: "마크3 생존자", itemCount: 1 },
      { itemName: "일 토로 설계도", itemCount: 1 },
      { itemName: "소음기2", itemCount: 1 },
    ],
    type: "sell",
    count: 10,
    createdAt: "2025-01-01",
    category: "아이템",
    itemState: "active",
  },
  {
    id: 3,
    title: "아이템 3",
    description: "설명 3",
    tradeItems: [
      { itemName: "마크3 생존자", itemCount: 1 },
      { itemName: "일 토로 설계도", itemCount: 1 },
      { itemName: "소음기2", itemCount: 1 },
    ],
    type: "sell",
    count: 10,
    createdAt: "2025-01-01",
    category: "아이템",
    itemState: "active",
  },
  {
    id: 4,
    title: "아이템 4",
    description: "설명 4",
    tradeItems: [
      { itemName: "마크3 생존자", itemCount: 1 },
      { itemName: "일 토로 설계도", itemCount: 1 },
      { itemName: "소음기2", itemCount: 1 },
    ],
    type: "sell",
    count: 10,
    createdAt: "2025-01-01",
    category: "아이템",
    itemState: "active",
  },
  {
    id: 5,
    title: "아이템 5",
    description: "설명 5",
    tradeItems: [
      { itemName: "마크3 생존자", itemCount: 1 },
      { itemName: "일 토로 설계도", itemCount: 1 },
      { itemName: "소음기2", itemCount: 1 },
    ],
    type: "sell",
    count: 10,
    createdAt: "2025-01-01",
    category: "아이템",
    itemState: "active",
  },
  {
    id: 6,
    title: "아이템 6",
    description: "설명 6",
    tradeItems: [
      { itemName: "마크3 생존자", itemCount: 1 },
      { itemName: "일 토로 설계도", itemCount: 1 },
      { itemName: "소음기2", itemCount: 1 },
    ],
    type: "sell",
    count: 10,
    createdAt: "2025-01-01",
    category: "아이템",
    itemState: "active",
  },
];

export default function Sell() {
  return (
    <ListPageLayout>
      <div className="w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2 gap-4">
          {mockItems.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </ListPageLayout>
  );
}
