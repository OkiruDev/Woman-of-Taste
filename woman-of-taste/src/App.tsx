import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Journal from "@/pages/Journal";
import JournalPost from "@/pages/JournalPost";
import Events from "@/pages/Events";
import EventDetail from "@/pages/EventDetail";
import EventsJohannesburg from "@/pages/EventsJohannesburg";
import EventsCapeTown from "@/pages/EventsCapeTown";
import EventsPretoria from "@/pages/EventsPretoria";
import ExperiencePrivateDining from "@/pages/ExperiencePrivateDining";
import ExperienceWineTasting from "@/pages/ExperienceWineTasting";
import ExperienceNetworking from "@/pages/ExperienceNetworking";
import ExperienceLifestyle from "@/pages/ExperienceLifestyle";
import Partnerships from "@/pages/Partnerships";
import Contact from "@/pages/Contact";

import BookingApprove from "@/pages/BookingApprove";
import BookingDecline from "@/pages/BookingDecline";
import RefundForm from "@/pages/RefundForm";
import TicketPage from "@/pages/TicketPage";
import Restaurants from "@/pages/Restaurants";
import RestaurantPost from "@/pages/RestaurantPost";
import Services from "@/pages/Services";
import ServiceDetail from "@/pages/ServiceDetail";
import ServiceEnquiry from "@/pages/ServiceEnquiry";
import ExperiencesIndex from "@/pages/ExperiencesIndex";
import ExperienceCategory from "@/pages/ExperienceCategory";
import ExperienceProvider from "@/pages/ExperienceProvider";
import WhatsOn from "@/pages/WhatsOn";
import Explore from "@/pages/Explore";
import Redirect from "@/pages/Redirect";
import ConsentBanner from "@/components/ConsentBanner";
import ProfileSetup from "@/pages/ProfileSetup";
import AttendeeDirectory from "@/pages/AttendeeDirectory";

const queryClient = new QueryClient();

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location]);
  return null;
}

function Router() {
  return (
    <Switch>
      {/* Public routes */}
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/explore" component={Explore} />
      <Route path="/explore/:slug" component={RestaurantPost} />
      <Route path="/restaurants" component={Explore} />
      <Route path="/restaurants/:slug" component={RestaurantPost} />
      <Route path="/journal" component={Journal} />
      <Route path="/journal/:slug" component={JournalPost} />
      <Route path="/blog" component={Journal} />
      <Route path="/blog/:slug" component={JournalPost} />
      <Route path="/whats-on" component={WhatsOn} />
      <Route path="/events" component={Events} />
      <Route path="/events/johannesburg" component={EventsJohannesburg} />
      <Route path="/events/cape-town" component={EventsCapeTown} />
      <Route path="/events/pretoria" component={EventsPretoria} />
      <Route path="/events/:id" component={EventDetail} />
      <Route path="/experiences" component={ExperiencesIndex} />
      <Route path="/experiences/private-dining" component={ExperiencePrivateDining} />
      <Route path="/experiences/wine-tasting" component={ExperienceWineTasting} />
      <Route path="/experiences/networking" component={ExperienceNetworking} />
      <Route path="/experiences/lifestyle" component={ExperienceLifestyle} />
      <Route path="/experiences/:slug" component={ExperienceCategory} />
      <Route path="/experiences/:category/:provider" component={ExperienceProvider} />
      <Route path="/services" component={Services} />
      <Route path="/services/:slug/enquire" component={ServiceEnquiry} />
      <Route path="/services/:slug" component={ServiceDetail} />
      <Route path="/partnerships" component={Partnerships} />
      <Route path="/contact" component={Contact} />
      <Route path="/bookings/approve/:token" component={BookingApprove} />
      <Route path="/bookings/decline/:token" component={BookingDecline} />
      <Route path="/refund/:token" component={RefundForm} />
      <Route path="/ticket/:qrToken" component={TicketPage} />
      <Route path="/profile/setup" component={ProfileSetup} />
      <Route path="/events/:eventId/attendees" component={AttendeeDirectory} />

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <ScrollToTop />
          <Router />
          <ConsentBanner />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
