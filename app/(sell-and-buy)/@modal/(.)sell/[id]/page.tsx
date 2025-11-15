import { ItemDetailDrawer } from "@/components/item-detail-drawer";

export default async function SellItemModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ItemDetailDrawer type="sell" id={id} />;
}

