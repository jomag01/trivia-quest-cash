import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export type PaymentMode = "ewallet" | "cod" | "both";
export interface BasketItem {
  rowId: string;
  basket: number;
  pinned: boolean;
  paymentMode: PaymentMode;
  product: { id: string; name: string; final_price: number; image_url: string | null; seller_id?: string | null };
}

/** Live basket for a stream: numbered items + pinned item, synced in realtime. */
export function useLiveBasket(streamId: string | undefined) {
  const [items, setItems] = useState<BasketItem[]>([]);
  const [loading, setLoading] = useState(Boolean(streamId));
  const [error, setError] = useState(false);
  const requestId = useRef(0);

  const load = useCallback(async () => {
    const currentRequest = ++requestId.current;
    if (!streamId) {
      setItems([]);
      setError(false);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(false);
    try {
      const { data: rows, error: rowsError } = await supabase
        .from("live_stream_products")
        .select("id, product_id, display_order, basket_number, pinned_at, payment_mode")
        .eq("stream_id", streamId)
        .order("display_order");
      if (rowsError) throw rowsError;
      if (!rows?.length) {
        if (currentRequest === requestId.current) setItems([]);
        return;
      }

      const { data: prods, error: productsError } = await supabase
        .from("products")
        .select("id, name, final_price, image_url, seller_id")
        .in("id", rows.map((r) => r.product_id));
      if (productsError) throw productsError;
      const map = new Map((prods || []).map((p) => [p.id, p]));
      const latestPin = rows.reduce<string | null>(
        (acc, r) => (r.pinned_at && (!acc || r.pinned_at > acc) ? r.pinned_at : acc), null);
      const nextItems = rows
        .filter((r) => map.has(r.product_id))
        .map((r, i) => ({
          rowId: r.id,
          basket: r.basket_number ?? (r.display_order ?? i) + 1,
          pinned: !!latestPin && r.pinned_at === latestPin,
          paymentMode: ((r as any).payment_mode || "both") as PaymentMode,
          product: map.get(r.product_id) as BasketItem["product"],
        }))
        .sort((a, b) => a.basket - b.basket);
      if (currentRequest === requestId.current) setItems(nextItems);
    } catch (loadError) {
      console.error("Failed to load live basket:", loadError);
      if (currentRequest === requestId.current) {
        setItems([]);
        setError(true);
      }
    } finally {
      if (currentRequest === requestId.current) setLoading(false);
    }
  }, [streamId]);

  useEffect(() => {
    if (!streamId) return;
    load();
    const ch = supabase
      .channel(`basket-${streamId}`)
      .on("postgres_changes",
        { event: "*", schema: "public", table: "live_stream_products", filter: `stream_id=eq.${streamId}` },
        () => load())
      .subscribe();
    return () => { supabase.removeChannel(ch); };
  }, [streamId, load]);

  const pinned = items.find((i) => i.pinned) || null;
  return { items, pinned, reload: load, loading, error };
}
