import { Switch, Route, useLocation } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { Layout } from "@/components/layout/Layout";
import { PageLoader } from "@/components/ui/PageLoader";
import { useState, useEffect, useCallback } from "react";
import Home from "@/pages/home";
import About from "@/pages/about";
import Services from "@/pages/services";
import ServiceDetail from "@/pages/service-detail";
import Solutions from "@/pages/solutions";
import Team from "@/pages/team";
import Careers from "@/pages/careers";
import Contact from "@/pages/contact";
import Legal from "@/pages/legal";
import MarketingEventGallery from "@/pages/marketing-event-gallery";
import MarketingEventTestimonials from "@/pages/marketing-event-testimonials";
import NotFound from "@/pages/not-found";

function NavigationWrapper({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isLoading, setIsLoading] = useState(true);

  const triggerLoading = useCallback(() => {
    setIsLoading(true);
    window.scrollTo(0, 0);
    setTimeout(() => {
      setIsLoading(false);
    }, 500);
  }, []);

  // Trigger on location change
  useEffect(() => {
    triggerLoading();
  }, [location, triggerLoading]);

  // Handle same-page clicks
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (target && target.href) {
        const url = new URL(target.href);
        if (url.origin === window.location.origin) {
          // If it's the same page, trigger loading manually
          if (url.pathname === window.location.pathname && url.search === window.location.search) {
            triggerLoading();
          }
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, [triggerLoading]);

  return (
    <>
      <PageLoader isLoading={isLoading} />
      {children}
    </>
  );
}

function Router() {
  return (
    <NavigationWrapper>
      <Layout>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/about" component={About} />
          <Route path="/services" component={Services} />
          <Route path="/services/:slug" component={ServiceDetail} />
          <Route path="/team" component={Team} />
          <Route path="/careers" component={Careers} />
          <Route path="/contact" component={Contact} />
          <Route path="/solutions" component={Solutions} />
          <Route path="/legal" component={Legal} />

          {/* Marketing & Event Section */}
          <Route path="/marketing-event/gallery" component={MarketingEventGallery} />
          <Route path="/marketing-event/testimonials" component={MarketingEventTestimonials} />

          <Route component={NotFound} />
        </Switch>
      </Layout>
    </NavigationWrapper>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Toaster />
      <Router />
    </QueryClientProvider>
  );
}

export default App;
