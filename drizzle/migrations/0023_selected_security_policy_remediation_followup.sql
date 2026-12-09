DROP POLICY IF EXISTS "System can insert order items" ON public.order_items;

DROP POLICY IF EXISTS "System can insert product referrals" ON public.product_referrals;
CREATE POLICY "Buyers can record their own product referrals" ON public.product_referrals
  FOR INSERT TO authenticated
  WITH CHECK (
    auth.uid() = referred_user_id
    AND EXISTS (
      SELECT 1 FROM public.orders o
      WHERE o.id = product_referrals.order_id
        AND o.user_id = auth.uid()
        AND o.product_referrer_id = product_referrals.referrer_id
    )
    AND EXISTS (
      SELECT 1 FROM public.products p
      WHERE p.id = product_referrals.product_id
        AND p.referral_commission_diamonds = product_referrals.commission_diamonds
    )
  );

DROP POLICY IF EXISTS "Anyone can read listing features" ON public.listing_features;
CREATE POLICY "Public can view features on active marketplace listings" ON public.listing_features
  FOR SELECT TO anon, authenticated
  USING (
    entity_type = 'marketplace'
    AND EXISTS (
      SELECT 1 FROM public.marketplace_listings ml
      WHERE ml.id = listing_features.entity_id
        AND ml.status = 'active'::public.marketplace_listing_status
    )
  );

DROP POLICY IF EXISTS "Authenticated users can manage listing features" ON public.listing_features;
CREATE POLICY "Marketplace owners and admins can manage listing features" ON public.listing_features
  FOR ALL TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin'::text)
    OR (
      entity_type = 'marketplace'
      AND EXISTS (
        SELECT 1 FROM public.marketplace_listings ml
        WHERE ml.id = listing_features.entity_id
          AND ml.seller_id = auth.uid()
      )
    )
  )
  WITH CHECK (
    public.has_role(auth.uid(), 'admin'::text)
    OR (
      entity_type = 'marketplace'
      AND EXISTS (
        SELECT 1 FROM public.marketplace_listings ml
        WHERE ml.id = listing_features.entity_id
          AND ml.seller_id = auth.uid()
      )
    )
  );

DROP POLICY IF EXISTS "Anyone can view counts" ON public.post_views;
CREATE POLICY "Users can view their own post views" ON public.post_views
  FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'::text));

DROP POLICY IF EXISTS "Group members can view attachments" ON public.message_attachments;
CREATE POLICY "Conversation members can view attachments" ON public.message_attachments
  FOR SELECT TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin'::text)
    OR EXISTS (
      SELECT 1 FROM public.group_messages gm
      WHERE gm.id = message_attachments.message_id
        AND public.is_group_member(auth.uid(), gm.group_id)
    )
    OR EXISTS (
      SELECT 1
      FROM public.chatmate_messages cm
      JOIN public.chatmate_rooms room ON room.id = cm.room_id
      WHERE cm.id = message_attachments.message_id
        AND auth.uid() = ANY(room.participant_ids)
    )
  );

DROP POLICY IF EXISTS "Anyone can view shares" ON public.post_shares;
CREATE POLICY "Users can view their own post shares" ON public.post_shares
  FOR SELECT TO authenticated
  USING (user_id = auth.uid() OR public.has_role(auth.uid(), 'admin'::text));

DROP POLICY IF EXISTS "Allow insert for authenticated users trigger context" ON public.seller_referrer_earnings;
CREATE POLICY "Sellers can insert their own referral earnings" ON public.seller_referrer_earnings
  FOR INSERT TO authenticated
  WITH CHECK (
    public.has_role(auth.uid(), 'admin'::text)
    OR (
      seller_id = auth.uid()
      AND source_category IN ('products', 'auctions', 'services', 'food', 'marketplace')
      AND EXISTS (
        SELECT 1 FROM public.profiles seller
        WHERE seller.id = seller_referrer_earnings.seller_id
          AND (seller.seller_referrer_id = seller_referrer_earnings.referrer_id
            OR seller.referred_by = seller_referrer_earnings.referrer_id)
      )
    )
  );

DROP POLICY IF EXISTS "Anyone can insert link tracking" ON public.link_tracking;
CREATE POLICY "Visitors can record unconverted referral clicks" ON public.link_tracking
  FOR INSERT TO anon, authenticated
  WITH CHECK (
    visitor_id IS NOT NULL
    AND length(visitor_id) BETWEEN 1 AND 128
    AND link_type IN ('referral', 'product', 'affiliate', 'live_stream')
    AND COALESCE(converted, false) = false
    AND converted_at IS NULL
    AND conversion_type IS NULL
  );

CREATE TABLE public.link_tracking_owners (
  tracking_id uuid PRIMARY KEY REFERENCES public.link_tracking(id) ON DELETE CASCADE,
  user_id uuid NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.link_tracking_owners TO authenticated;
GRANT ALL ON public.link_tracking_owners TO service_role;
ALTER TABLE public.link_tracking_owners ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view their own link tracking ownership" ON public.link_tracking_owners
  FOR SELECT TO authenticated
  USING (user_id = auth.uid());

CREATE OR REPLACE FUNCTION public.capture_link_tracking_owner()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF auth.uid() IS NOT NULL THEN
    INSERT INTO public.link_tracking_owners (tracking_id, user_id)
    VALUES (NEW.id, auth.uid())
    ON CONFLICT (tracking_id) DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.capture_link_tracking_owner() FROM PUBLIC, anon, authenticated;
DROP TRIGGER IF EXISTS capture_link_tracking_owner_after_insert ON public.link_tracking;
CREATE TRIGGER capture_link_tracking_owner_after_insert
  AFTER INSERT ON public.link_tracking
  FOR EACH ROW EXECUTE FUNCTION public.capture_link_tracking_owner();

DROP POLICY IF EXISTS "Anyone can update link tracking" ON public.link_tracking;
CREATE POLICY "Visitors can update their own tracking conversions" ON public.link_tracking
  FOR UPDATE TO authenticated
  USING (
    COALESCE(converted, false) = false
    AND EXISTS (
      SELECT 1 FROM public.link_tracking_owners owner_map
      WHERE owner_map.tracking_id = link_tracking.id
        AND owner_map.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.link_tracking_owners owner_map
      WHERE owner_map.tracking_id = link_tracking.id
        AND owner_map.user_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "Anyone can read link for redirect" ON public.shortened_links;

DROP POLICY IF EXISTS "Public read cache" ON public.ai_response_cache;
CREATE POLICY "Admins can read AI response cache" ON public.ai_response_cache
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::text));

DROP POLICY IF EXISTS "Anyone can view settings" ON public.advanced_ad_settings;
CREATE POLICY "Admins can read advanced ad settings" ON public.advanced_ad_settings
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::text));

DROP POLICY IF EXISTS "Anyone can view segments" ON public.retargeting_segments;
CREATE POLICY "Admins can read retargeting segments" ON public.retargeting_segments
  FOR SELECT TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::text));

DROP POLICY IF EXISTS "Anyone can view aspn pools" ON public.aspn_pools;
DROP POLICY IF EXISTS "Anyone can view aspn cycles" ON public.aspn_cycles;