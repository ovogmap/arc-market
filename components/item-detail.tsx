import { Badge } from "@/components/ui/badge";
import type { ItemDetail } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ItemDetailProps {
  item: ItemDetail;
}

export function ItemDetail({ item }: ItemDetailProps) {
  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <div className="flex items-start justify-between gap-4 mb-6">
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-2">{item.title}</h1>
          <p className="text-lg text-muted-foreground">{item.description}</p>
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
      <div className="space-y-4">
        <div>
          <h2 className="text-xl font-semibold mb-2">필요 아이템</h2>
          {item.incomingItems.map((v) => (
            <Badge key={v}>{v}</Badge>
          ))}
        </div>
        {/* 여기에 추가 상세 정보 추가 가능 */}
      </div>
    </div>
  );
}
