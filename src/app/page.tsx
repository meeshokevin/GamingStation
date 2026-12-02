import { AnnouncementBar } from "@/components/site/announcement-bar";
import { SiteHeader } from "@/components/site/site-header";
import { Hero } from "@/components/site/hero";
import { GtaSpotlight } from "@/components/site/gta-spotlight";
import { About } from "@/components/site/about";
import { Zones } from "@/components/site/zones";
import { Games } from "@/components/site/games";
import { Pricing } from "@/components/site/pricing";
import { BookingForm } from "@/components/site/booking-form";
import { Gallery } from "@/components/site/gallery";
import { Faq } from "@/components/site/faq";
import { LocationContact } from "@/components/site/location-contact";
import { SiteFooter } from "@/components/site/site-footer";
import { FloatingActions } from "@/components/site/floating-actions";

export default function Home() {
  return (
    <>
      <AnnouncementBar />
      <SiteHeader />
      <main id="main">
        <Hero />
        <GtaSpotlight />
        <About />
        <Zones />
        <Games />
        <Pricing />
        <BookingForm />
        <Gallery />
        <Faq />
        <LocationContact />
      </main>
      <SiteFooter />
      <FloatingActions />
    </>
  );
}
