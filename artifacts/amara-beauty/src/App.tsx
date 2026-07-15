import { Switch, Route, Router as WouterRouter } from "wouter";
  import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
  import { Toaster } from "@/components/ui/toaster";
  import { TooltipProvider } from "@/components/ui/tooltip";
  import { CartProvider } from "./contexts/CartContext";
  import { WishlistProvider } from "./contexts/WishlistContext";
  import { AuthProvider } from "./contexts/AuthContext";
  import { CompareProvider } from "./contexts/CompareContext";
  import { LanguageProvider } from "./contexts/LanguageContext";
  import AuthModal from "./components/auth/AuthModal";
  import CartDrawer from "./components/CartDrawer";
  import WhatsAppButton from "./components/WhatsAppButton";
  import Layout from "./components/layout/Layout";
  import NotFound from "@/pages/not-found";
  import Home from "./pages/Home";
  import Shop from "./pages/Shop";
  import ProductDetail from "./pages/ProductDetail";
  import Cart from "./pages/Cart";
  import Checkout from "./pages/Checkout";
  import ShadeMatching from "./pages/ShadeMatching";
  import About from "./pages/About";
  import Salon from "./pages/Salon";
  import Contact from "./pages/Contact";
  import BrandCollection from "./pages/BrandCollection";
  import Brands from "./pages/Brands";
  import Wishlist from "./pages/Wishlist";
  import Admin from "./pages/Admin";
  import ShadeFinder from "./pages/ShadeFinder";
  import CompareProducts from "./pages/CompareProducts";
  import Rewards from "./pages/Rewards";
  import TrackOrder from "./pages/TrackOrder";
  import Account from "./pages/Account";

  const queryClient = new QueryClient({
    defaultOptions: { queries: { staleTime: 1000 * 60 * 5, retry: 2 } },
  });

  function StoreRouter() {
    return (
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/shop" component={() => <Shop defaultFilter="all" />} />
        <Route path="/best-sellers" component={() => <Shop defaultFilter="best-sellers" />} />
        <Route path="/new-arrivals" component={() => <Shop defaultFilter="new-arrivals" />} />
        <Route path="/product/:id" component={ProductDetail} />
        <Route path="/brand/:brandSlug" component={BrandCollection} />
        <Route path="/brands" component={Brands} />
        <Route path="/shade-matching" component={ShadeMatching} />
        <Route path="/about" component={About} />
        <Route path="/salon" component={Salon} />
        <Route path="/contact" component={Contact} />
        <Route path="/cart" component={Cart} />
        <Route path="/checkout" component={Checkout} />
        <Route path="/wishlist" component={Wishlist} />
        <Route path="/shade-finder" component={ShadeFinder} />
        <Route path="/compare" component={CompareProducts} />
        <Route path="/rewards" component={Rewards} />
        <Route path="/track-order" component={TrackOrder} />
        <Route path="/account" component={Account} />
        <Route component={NotFound} />
      </Switch>
    );
  }

  function App() {
    return (
      <QueryClientProvider client={queryClient}>
        <LanguageProvider>
          <AuthProvider>
            <CartProvider>
              <CompareProvider>
                <WishlistProvider>
                  <TooltipProvider>
                    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
                      <Switch>
                        <Route path="/admin" component={Admin} />
                        <Route>
                          <Layout>
                            <StoreRouter />
                          </Layout>
                        </Route>
                      </Switch>
                    </WouterRouter>
                    <CartDrawer />
                    <WhatsAppButton />
                    <Toaster />
                    <AuthModal />
                  </TooltipProvider>
                </WishlistProvider>
              </CompareProvider>
            </CartProvider>
          </AuthProvider>
        </LanguageProvider>
      </QueryClientProvider>
    );
  }

  export default App;
  