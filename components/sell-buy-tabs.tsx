"use client";

import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { usePathname, useRouter } from "next/navigation";

export function SellBuyTabs() {
  const pathname = usePathname();
  const router = useRouter();
  const currentTab = pathname.includes("/buy") ? "buy" : "sell";

  const handleValueChange = (value: string) => {
    router.push(value === "buy" ? "/buy" : "/sell");
  };

  return (
    <Tabs value={currentTab} onValueChange={handleValueChange}>
      <TabsList>
        <TabsTrigger className="cursor-pointer" value="sell">
          판매
        </TabsTrigger>
        <TabsTrigger className="cursor-pointer" value="buy">
          구매
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
