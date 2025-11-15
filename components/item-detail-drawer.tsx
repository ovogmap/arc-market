"use client";

import { Badge } from "@/components/ui/badge";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import type { ItemDetail, ItemType } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface ItemDetailDrawerProps {
  type: ItemType;
  id: string;
}

// 임시 데이터 (나중에 API나 DB에서 가져올 데이터)
const mockItems: Record<string, Record<string, ItemDetail>> = {
  sell: {
    "1": {
      id: 1,
      title: "아이템 1",
      description: "설명 1",
      price: "10,000원",
      incomingItems: [],
      discordLink: "",
      type: "sell",
    },
    "2": {
      id: 2,
      title: "아이템 2",
      description: "설명 2",
      price: "20,000원",
      incomingItems: [],
      discordLink: "",
      type: "sell",
    },
    "3": {
      id: 3,
      title: "아이템 3",
      description: "설명 3",
      price: "30,000원",
      incomingItems: [],
      discordLink: "",
      type: "sell",
    },
    "4": {
      id: 4,
      title: "아이템 4",
      description: "설명 4",
      price: "40,000원",
      incomingItems: [],
      discordLink: "",
      type: "sell",
    },
    "5": {
      id: 5,
      title: "아이템 5",
      description: "설명 5",
      price: "50,000원",
      incomingItems: [],
      discordLink: "",
      type: "sell",
    },
    "6": {
      id: 6,
      title: "아이템 6",
      description: "설명 6",
      price: "60,000원",
      incomingItems: [],
      discordLink: "",
      type: "sell",
    },
  },
  buy: {
    "1": {
      id: 1,
      title: "구매 아이템 1",
      description: "설명 1",
      price: "10,000원",
      incomingItems: [],
      discordLink: "",
      type: "buy",
    },
    "2": {
      id: 2,
      title: "구매 아이템 2",
      description: "설명 2",
      price: "20,000원",
      incomingItems: [],
      discordLink: "",
      type: "buy",
    },
    "3": {
      id: 3,
      title: "구매 아이템 3",
      description: "설명 3",
      price: "30,000원",
      incomingItems: [],
      discordLink: "",
      type: "buy",
    },
    "4": {
      id: 4,
      title: "구매 아이템 4",
      description: "설명 4",
      price: "40,000원",
      incomingItems: [],
      discordLink: "",
      type: "buy",
    },
  },
};

export function ItemDetailDrawer({ type, id }: ItemDetailDrawerProps) {
  const router = useRouter();
  const [open, setOpen] = useState(true);
  const item = mockItems[type]?.[id];

  useEffect(() => {
    if (!item) {
      router.back();
    }
  }, [item, router]);

  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      router.back();
    }
  };

  if (!item) return null;

  return (
    <Drawer open={open} onOpenChange={handleOpenChange} direction="right">
      <DrawerContent className="max-h-[96vh]">
        <DrawerHeader className="text-left">
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <DrawerTitle className="text-2xl">{item.title}</DrawerTitle>
              <DrawerDescription className="mt-2 text-base">
                {item.description}
              </DrawerDescription>
            </div>
            <Badge
              variant="secondary"
              className={cn(
                "shrink-0",
                item.type === "sell"
                  ? "bg-green-500/10 text-green-700 dark:text-green-400 dark:bg-green-500/20"
                  : "bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 dark:bg-yellow-500/20"
              )}
            >
              {item.type === "sell" ? "판매" : "구매"}
            </Badge>
          </div>
        </DrawerHeader>
        <div className="px-4 pb-4 overflow-y-auto">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">가격</h3>
              <p className="text-2xl font-bold">{item.price}</p>
            </div>
            {/* 여기에 추가 상세 정보 추가 가능 */}
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
