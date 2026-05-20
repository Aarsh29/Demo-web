import { Toaster } from "@/components/ui/sonner";
import { AnimatePresence, motion } from "motion/react";
import {
  Link,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
  useRouterState,
} from "@tanstack/react-router";
import CursorEnergyWeb from "./components/CursorEnergyWeb";
import CursorSpotlight from "./components/CursorSpotlight";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import BackToTop from "./components/BackToTop";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Locations from "./pages/Locations";
import Products from "./pages/Products";
import Services from "./pages/Services";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";
import Loader from "./components/Loader";
import { useState, useEffect } from "react";

export { Link, useRouterState };

const rootRoute = createRootRoute({
  component: () => {
    const routerState = useRouterState();
    return (
      <>
        <CursorEnergyWeb />
        <CursorSpotlight />
        <ScrollProgress />
        <Navbar />
        <AnimatePresence mode="wait">
          <motion.main
            key={routerState.location.pathname}
            initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -10, filter: "blur(5px)" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.main>
        </AnimatePresence>
        <Footer />
        <BackToTop />
        <Toaster richColors position="top-right" />
      </>
    );
  },
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Home,
});
const productsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/products",
  component: Products,
});
const servicesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/services",
  component: Services,
});
const locationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/locations",
  component: Locations,
});
const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: Contact,
});
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: Admin,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  productsRoute,
  servicesRoute,
  locationsRoute,
  contactRoute,
  adminRoute,
]);

const router = createRouter({
  routeTree,
  defaultNotFoundComponent: NotFound,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  const [loading, setLoading] = useState(true);

  // Lock scrolling while loading
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [loading]);

  return (
    <>
      <AnimatePresence>
        {loading && <Loader onComplete={() => setLoading(false)} />}
      </AnimatePresence>
      <RouterProvider router={router} />
    </>
  );
}
