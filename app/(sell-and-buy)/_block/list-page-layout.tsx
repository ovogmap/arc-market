import { SellBuyTabs } from "@/components/sell-buy-tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ListPageLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col items-start max-w-[1200px] w-full p-4 gap-4">
      <SellBuyTabs />
      <div className="flex flex-row items-center w-full gap-4">
        <Input className="w-100" type="text" placeholder="검색" />
        <Button className="cursor-pointer">검색</Button>
      </div>
      {children}
    </section>
  );
}
