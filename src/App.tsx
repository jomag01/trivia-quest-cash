import { Suspense, lazy, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { LiveBroadcastProvider } from "./contexts/LiveBroadcastContext";
import Navigation from "./components/Navigation";
import { parseAndTrackFromUrl } from "@/lib/cookieTracking";
import { useDeepLinkTracking } from "@/hooks/useDeepLinkTracking";
// AffiliateSignupPopup removed per user request
import { PurchaseNotification } from "./components/PurchaseNotification";
import { ErrorReportButton } from "./components/ErrorReportButton";
import { CookieConsentPopup } from "./components/CookieConsentPopup";

// Lazy load all pages for code splitting
const AIHub = lazy(() => import("./pages/AIHub"));
const Games = lazy(() => import("./pages/Games"));
const Home = lazy(() => import("./pages/Home"));
const Game = lazy(() => import("./pages/Game"));
const MobaGame = lazy(() => import("./pages/MobaGame"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Auth = lazy(() => import("./pages/Auth"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
const OAuthConsent = lazy(() => import("./pages/OAuthConsent"));
const Admin = lazy(() => import("./pages/Admin"));
const Shop = lazy(() => import("./pages/Shop"));
const TreasureHunt = lazy(() => import("./pages/TreasureHunt"));
const Community = lazy(() => import("./pages/Community"));
const Profile = lazy(() => import("./pages/Profile"));
const DiamondMarketplace = lazy(() => import("./components/DiamondMarketplace"));
const NotFound = lazy(() => import("./pages/NotFound"));
const SellerDashboard = lazy(() => import("./pages/SellerDashboard"));
const Booking = lazy(() => import("./pages/Booking"));
const Food = lazy(() => import("./pages/Food"));
const Chess = lazy(() => import("./pages/Chess"));
const GuessSong = lazy(() => import("./pages/GuessSong"));
const Notifications = lazy(() => import("./components/notifications/NotificationsPage"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const Auction = lazy(() => import("./pages/Auction"));
const Install = lazy(() => import("./pages/Install"));
const MyOrdersPage = lazy(() => import("./components/shop/MyOrdersPage"));
const Warehouse = lazy(() => import("./pages/Warehouse"));
const ShareholderRegistration = lazy(() => import("./pages/ShareholderRegistration"));
const BeesMate = lazy(() => import("./pages/ChatMates"));
const LinkRedirect = lazy(() => import("./pages/LinkRedirect"));
const BookService = lazy(() => import("./pages/BookService"));
const Live = lazy(() => import("./pages/Live"));
const Travel = lazy(() => import("./pages/Travel"));
const Investors = lazy(() => import("./pages/Investors"));

// Courier system pages
const CourierAdmin = lazy(() => import("./components/courier/admin/CourierAdminDashboard"));
const CourierHub = lazy(() => import("./components/courier/hub/HubOperationsPage"));
const CourierRider = lazy(() => import("./components/courier/rider/RiderMobileApp"));
const CourierCOD = lazy(() => import("./components/courier/cod/CODManagementPage"));
const CourierTracking = lazy(() => import("./components/courier/tracking/PublicTrackingPage"));
const InstallmentApply = lazy(() => import("./pages/InstallmentApply"));

// Configure QueryClient with aggressive caching
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30, // 30 minutes (formerly cacheTime)
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

// Loading fallback component
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-background">
    <div className="w-10 h-10 border-3 border-primary/20 border-t-primary rounded-full animate-spin" />
  </div>
);

// Deep link and cookie tracking component
const CookieTracker = () => {
  const location = useLocation();
  
  // Use deep link tracking hook
  useDeepLinkTracking();
  
  useEffect(() => {
    // Also run legacy tracking for backwards compatibility
    parseAndTrackFromUrl();
  }, [location.search]);
  
  return null;
};

// Page view tracking component
const PageTracker = () => {
  const location = useLocation();
  
  useEffect(() => {
    const trackPage = async () => {
      try {
        const visitorId = localStorage.getItem('aff_visitor_id') || `${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 15)}`;
        if (!localStorage.getItem('aff_visitor_id')) {
          localStorage.setItem('aff_visitor_id', visitorId);
        }
        
        const { supabase } = await import("@/integrations/supabase/client");
        const { data: { user } } = await supabase.auth.getUser();
        
        await supabase.from("page_views").insert({
          visitor_id: visitorId,
          user_id: user?.id || null,
          page_path: location.pathname,
          page_title: document.title,
          referrer_url: document.referrer || null,
          user_agent: navigator.userAgent,
          referral_source: document.referrer ? 'organic' : 'direct'
        });
      } catch (error) {
        console.error("Error tracking page:", error);
      }
    };
    
    trackPage();
  }, [location.pathname]);
  
  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <LiveBroadcastProvider>
          <CookieTracker />
          <PageTracker />
          <Navigation />
          {/* AffiliateSignupPopup removed */}
          <PurchaseNotification />
          <ErrorReportButton />
          <CookieConsentPopup />
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<AIHub />} />
              <Route path="/ai-hub" element={<AIHub />} />
              <Route path="/games" element={<Games />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/game" element={<Game />} />
              <Route path="/game/:category" element={<Game />} />
              <Route path="/moba-game" element={<MobaGame />} />
              <Route path="/treasure-hunt" element={<TreasureHunt />} />
              <Route path="/diamond-marketplace" element={<DiamondMarketplace />} />
              <Route path="/community" element={<Community />} />
              <Route path="/shop" element={<Shop />} />
              <Route path="/live" element={<Live />} />
              <Route path="/travel" element={<Travel />} />
              <Route path="/investors" element={<Investors />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/food" element={<Food />} />
              <Route path="/chess" element={<Chess />} />
              <Route path="/guess-song" element={<GuessSong />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/seller" element={<SellerDashboard />} />
              <Route path="/home" element={<Home />} />
              <Route path="/profile/:userId" element={<Profile />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/privacy-policy" element={<PrivacyPolicy />} />
              <Route path="/terms-of-service" element={<TermsOfService />} />
              <Route path="/auction" element={<Auction />} />
              <Route path="/install" element={<Install />} />
              <Route path="/my-orders" element={<MyOrdersPage />} />
              <Route path="/warehouse" element={<Warehouse />} />
              <Route path="/shareholder-registration" element={<ShareholderRegistration />} />
              <Route path="/bees-mate" element={<BeesMate />} />
              <Route path="/s/:code" element={<LinkRedirect />} />
              <Route path="/book/:serviceId" element={<BookService />} />
              {/* Courier system routes */}
              <Route path="/courier-admin" element={<CourierAdmin />} />
              <Route path="/courier-hub" element={<CourierHub />} />
              <Route path="/courier-rider" element={<CourierRider />} />
              <Route path="/courier-cod" element={<CourierCOD />} />
              <Route path="/track/:trackingNumber" element={<CourierTracking />} />
              <Route path="/installment-apply" element={<InstallmentApply />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="/.lovable/oauth/consent" element={<OAuthConsent />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
          </LiveBroadcastProvider>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;