# Project Architecture Rules

- Use `useCanGoLive` as the single client-side source for live-selling approval state so every entry point stays synchronized with admin changes.
- Save broadcaster camera snapshots in `live_streams.thumbnail_url` via the existing media uploader; the Live and Shop listings share this persisted preview so finished streams retain their image.
- MCP server lives in `src/lib/mcp/` (bundled to `supabase/functions/mcp` by mcpPlugin) with Supabase OAuth so AI assistants act as the signed-in user under RLS.
- Paid live sessions are started only via the live_start_session RPC (direct live_streams inserts are blocked) so pass payment is enforced server-side.
- Restream lives: Restream pushes RTMP to a per-stream IVS channel; stream keys live only in owner-only live_stream_ingest, never in live_streams (publicly readable).
- Live sessions end only via the End button or when live_streams.ends_at passes (server-set from live_plans.max_hours, extended only through live_extend_wallet) so signal loss never ends a live.
- Camera lives publish to a per-live AWS IVS Real-Time stage (self-signed ES384 tokens; stage info only in service-role-only live_stream_stages) and fall back to the peer-to-peer SFU only when the stage is unavailable, so audiences scale without per-viewer AWS calls.
- Request camera capture dimensions matching the screen orientation for live broadcasts so portrait previews and viewer feeds are not cropped from landscape frames.
- Derive live viewer product cards and pinned items from `useLiveBasket` so initial loads and in-session basket changes share one source.
- Weather's worldwide cyclone tracker reads GDACS alerts and Open-Meteo point forecasts in the client, with a bundled world outline; separate alert history from model forecasts to avoid implying advisory-grade live tracking.
- Keep weather-map zoom/pan in the maintained transform library and resolve clicked coordinates through the SVG screen transform so point selection remains accurate at any scale.
- Store Shop delivery preferences as calendar dates at least 14 days (2 weeks) after the Manila day, validated on client and server (orders.validate_order_delivery_date); use shared order-linked ProviderChat for scheduling and seller order membership for multi-seller carts so requests reach each seller.
- Store authenticated link-tracking ownership in a private helper table populated on insert, so only each visitor can update their own conversion without exposing ownership to referrers.
