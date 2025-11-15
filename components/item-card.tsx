"use client";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatRelativeDate } from "@/lib/date-utils";
import type { ItemDetail } from "@/lib/types";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface ItemCardProps {
  item: ItemDetail;
  className?: string;
}

export function ItemCard({ item, className }: ItemCardProps) {
  return (
    <Link href={`/${item.type}/${item.id}`}>
      <Card
        className={cn(
          "hover:shadow-md transition-shadow cursor-pointer gap-4",
          className
        )}
      >
        <CardHeader className="gap-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-col gap-1 flex-1">
              <CardTitle className="text-lg font-bold">{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </div>
            <Badge
              variant="secondary"
              className={cn(
                "shrink-0",
                item.type === "sell"
                  ? "bg-green-500/10 text-green-700 dark:text-green-400 dark:bg-green-500/20"
                  : "bg-blue-500/10 text-blue-700 dark:text-blue-400 dark:bg-blue-500/20"
              )}
            >
              {item.type === "sell" ? "판매 중" : "구매 중"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="flex flex-col gap-1 w-full">
          <div className="w-full flex flex-row gap-2 gap-4">
            <p className="text-sm text-muted-foreground w-fit">
              {item.type === "sell" ? "판매" : "구매"} 아이템 수량
            </p>
            <p className="text-sm text-foreground w-fit">{item.count}개</p>
          </div>
          <div className="w-full flex flex-row gap-2 gap-4">
            <p className="text-sm text-muted-foreground w-fit">교환 아이템</p>
            <div className="flex flex-row items-center gap-2 flex-1 overflow-hidden flex-wrap">
              {item.tradeItems?.map((v) => (
                <Badge variant="outline" key={v.itemName}>
                  {v.itemName} {v.itemCount}개
                </Badge>
              ))}
            </div>
          </div>
          <div className="w-full flex flex-row gap-2 gap-4">
            <p className="text-sm text-muted-foreground w-fit">등록일</p>
            <p className="text-sm text-foreground w-fit">
              {item.createdAt ? formatRelativeDate(item.createdAt) : "-"}
            </p>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
