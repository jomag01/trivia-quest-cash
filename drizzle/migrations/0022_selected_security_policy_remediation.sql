DROP POLICY IF EXISTS "Authenticated users can upload files" ON public.file_uploads;
CREATE POLICY "Users can upload their own files" ON public.file_uploads
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Authenticated users can manage POD products" ON public.printify_products;
CREATE POLICY "POD owners and admins can manage products" ON public.printify_products
  FOR ALL TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin'::text)
    OR EXISTS (
      SELECT 1 FROM public.products p
      WHERE p.id = printify_products.product_id
        AND p.seller_id = auth.uid()
    )
  )
  WITH CHECK (
    public.has_role(auth.uid(), 'admin'::text)
    OR EXISTS (
      SELECT 1 FROM public.products p
      WHERE p.id = printify_products.product_id
        AND p.seller_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "Authenticated users can manage POD variants" ON public.printify_variants;
CREATE POLICY "POD owners and admins can manage variants" ON public.printify_variants
  FOR ALL TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin'::text)
    OR EXISTS (
      SELECT 1
      FROM public.printify_products pp
      JOIN public.products p ON p.id = pp.product_id
      WHERE pp.id = printify_variants.printify_product_id
        AND p.seller_id = auth.uid()
    )
  )
  WITH CHECK (
    public.has_role(auth.uid(), 'admin'::text)
    OR EXISTS (
      SELECT 1
      FROM public.printify_products pp
      JOIN public.products p ON p.id = pp.product_id
      WHERE pp.id = printify_variants.printify_product_id
        AND p.seller_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "Authenticated users can manage category fields" ON public.service_category_fields;
CREATE POLICY "Admins can manage service category fields" ON public.service_category_fields
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::text))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::text));

DROP POLICY IF EXISTS "Anyone can view all order items" ON public.order_items;

DROP POLICY IF EXISTS "System can update product referrals" ON public.product_referrals;

DROP POLICY IF EXISTS "System can update wallets" ON public.driver_wallets;
CREATE POLICY "Admins can manage driver wallets" ON public.driver_wallets
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::text))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::text));

DROP POLICY IF EXISTS "Anyone can view tracking events" ON public.courier_tracking_events;
CREATE POLICY "Shipment parties can view tracking events" ON public.courier_tracking_events
  FOR SELECT TO authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM public.courier_shipments s
      WHERE s.id = courier_tracking_events.shipment_id
        AND (
          s.seller_id = auth.uid()
          OR s.created_by = auth.uid()
          OR EXISTS (
            SELECT 1 FROM public.orders o
            WHERE o.id = s.order_id AND o.user_id = auth.uid()
          )
          OR EXISTS (
            SELECT 1 FROM public.courier_riders r
            WHERE r.id = s.pickup_rider_id AND r.user_id = auth.uid()
          )
          OR EXISTS (
            SELECT 1 FROM public.courier_riders r
            WHERE r.id = s.delivery_rider_id AND r.user_id = auth.uid()
          )
          OR public.has_courier_role(auth.uid(), 'courier_admin'::public.courier_role)
          OR EXISTS (
            SELECT 1 FROM public.courier_user_roles r
            WHERE r.user_id = auth.uid()
              AND r.role IN ('hub_manager'::public.courier_role, 'hub_staff'::public.courier_role)
              AND r.hub_id IN (s.origin_hub_id, s.destination_hub_id, s.current_hub_id)
          )
        )
    )
  );

DROP POLICY IF EXISTS "Anyone can view driver locations for active orders" ON public.driver_locations;
CREATE POLICY "Order parties can view driver locations" ON public.driver_locations
  FOR SELECT TO authenticated
  USING (
    public.has_role(auth.uid(), 'admin'::text)
    OR EXISTS (
      SELECT 1 FROM public.delivery_riders r
      WHERE r.id = driver_locations.driver_id AND r.user_id = auth.uid()
    )
    OR EXISTS (
      SELECT 1
      FROM public.food_orders fo
      JOIN public.food_vendors fv ON fv.id = fo.vendor_id
      WHERE fo.id = driver_locations.order_id
        AND (fo.customer_id = auth.uid() OR fv.owner_id = auth.uid())
    )
  );

DROP POLICY IF EXISTS "Allow update for authenticated users trigger context" ON public.seller_referrer_earnings;
CREATE POLICY "Admins can update seller referral earnings" ON public.seller_referrer_earnings
  FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::text))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::text));

DROP POLICY IF EXISTS "Anyone can update link tracking" ON public.link_tracking;

DROP POLICY IF EXISTS "Admins insert referral stats" ON public.beesmate_referral_stats;
CREATE POLICY "Admins can insert referral stats" ON public.beesmate_referral_stats
  FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'::text));

DROP POLICY IF EXISTS "System can insert commission notifications" ON public.commission_notifications;
CREATE POLICY "Admins can insert commission notifications" ON public.commission_notifications
  FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'::text));

DROP POLICY IF EXISTS "Anyone can record views" ON public.post_views;
CREATE POLICY "Users can record their own post views" ON public.post_views
  FOR INSERT TO authenticated
  WITH CHECK (
    auth.uid() = user_id
    AND EXISTS (SELECT 1 FROM public.posts p WHERE p.id = post_views.post_id)
  );

DROP POLICY IF EXISTS "Group members can upload attachments" ON public.message_attachments;
CREATE POLICY "Message authors can add attachments" ON public.message_attachments
  FOR INSERT TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.group_messages gm
      WHERE gm.id = message_attachments.message_id AND gm.user_id = auth.uid()
    )
    OR EXISTS (
      SELECT 1 FROM public.chatmate_messages cm
      WHERE cm.id = message_attachments.message_id AND cm.sender_id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "Service role can manage terms" ON public.legal_terms;
CREATE POLICY "Admins can manage legal terms" ON public.legal_terms
  FOR ALL TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::text))
  WITH CHECK (public.has_role(auth.uid(), 'admin'::text));

DROP POLICY IF EXISTS "Authenticated users can delete product images" ON storage.objects;
CREATE POLICY "Authenticated users can delete product images" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'product-images' AND (owner = auth.uid() OR public.has_role(auth.uid(), 'admin'::text)));

DROP POLICY IF EXISTS "Authenticated users can update product images" ON storage.objects;
CREATE POLICY "Authenticated users can update product images" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'product-images' AND (owner = auth.uid() OR public.has_role(auth.uid(), 'admin'::text)))
  WITH CHECK (bucket_id = 'product-images' AND (owner = auth.uid() OR public.has_role(auth.uid(), 'admin'::text)));

DROP POLICY IF EXISTS "Authenticated users can delete shop items" ON storage.objects;
CREATE POLICY "Authenticated users can delete shop items" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'shop-items' AND (owner = auth.uid() OR public.has_role(auth.uid(), 'admin'::text)));

DROP POLICY IF EXISTS "Authenticated users can update shop items" ON storage.objects;
CREATE POLICY "Authenticated users can update shop items" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'shop-items' AND (owner = auth.uid() OR public.has_role(auth.uid(), 'admin'::text)))
  WITH CHECK (bucket_id = 'shop-items' AND (owner = auth.uid() OR public.has_role(auth.uid(), 'admin'::text)));

DROP POLICY IF EXISTS "food_images_delete" ON storage.objects;
CREATE POLICY "food_images_delete" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'food-images' AND (owner = auth.uid() OR public.has_role(auth.uid(), 'admin'::text)));

DROP POLICY IF EXISTS "Users can delete their own food images" ON storage.objects;
CREATE POLICY "Users can delete their own food images" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'food-images' AND (owner = auth.uid() OR public.has_role(auth.uid(), 'admin'::text)));

DROP POLICY IF EXISTS "food_images_update" ON storage.objects;
CREATE POLICY "food_images_update" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'food-images' AND (owner = auth.uid() OR public.has_role(auth.uid(), 'admin'::text)))
  WITH CHECK (bucket_id = 'food-images' AND (owner = auth.uid() OR public.has_role(auth.uid(), 'admin'::text)));

DROP POLICY IF EXISTS "Users can update their own food images" ON storage.objects;
CREATE POLICY "Users can update their own food images" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'food-images' AND (owner = auth.uid() OR public.has_role(auth.uid(), 'admin'::text)))
  WITH CHECK (bucket_id = 'food-images' AND (owner = auth.uid() OR public.has_role(auth.uid(), 'admin'::text)));

DROP POLICY IF EXISTS "profile_pictures_auth_delete" ON storage.objects;
CREATE POLICY "profile_pictures_auth_delete" ON storage.objects
  FOR DELETE TO authenticated
  USING (bucket_id = 'profile-pictures' AND (owner = auth.uid() OR public.has_role(auth.uid(), 'admin'::text)));

DROP POLICY IF EXISTS "profile_pictures_auth_update" ON storage.objects;
CREATE POLICY "profile_pictures_auth_update" ON storage.objects
  FOR UPDATE TO authenticated
  USING (bucket_id = 'profile-pictures' AND (owner = auth.uid() OR public.has_role(auth.uid(), 'admin'::text)))
  WITH CHECK (bucket_id = 'profile-pictures' AND (owner = auth.uid() OR public.has_role(auth.uid(), 'admin'::text)));

DROP POLICY IF EXISTS "Users can view supplier documents" ON storage.objects;
CREATE POLICY "Users can view supplier documents" ON storage.objects
  FOR SELECT TO authenticated
  USING (
    bucket_id = 'supplier-documents'
    AND (owner = auth.uid() OR public.has_role(auth.uid(), 'admin'::text))
  );