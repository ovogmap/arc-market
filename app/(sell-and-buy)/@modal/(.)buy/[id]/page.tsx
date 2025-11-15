import { ItemDetailDrawer } from "@/components/item-detail-drawer";

export default async function BuyItemModal({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ItemDetailDrawer type="buy" id={id} />;
}

