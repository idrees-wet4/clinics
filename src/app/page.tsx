"use client";

import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBadges from "@/components/TrustBadges";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import BeforeAfter from "@/components/BeforeAfter";
import Doctors from "@/components/Doctors";
import GoogleRating from "@/components/GoogleRating";
import Testimonials from "@/components/Testimonials";
import InsuranceSection from "@/components/InsuranceSection";
import ClinicTimeline from "@/components/ClinicTimeline";
import BookingSteps from "@/components/BookingSteps";
import FAQ from "@/components/FAQ";
import Blog from "@/components/Blog";
import FeaturedIn from "@/components/FeaturedIn";
import MapSection from "@/components/MapSection";
import Appointment from "@/components/Appointment";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
      setShowScrollTop(scrollTop > 500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      <Header />

      <main>
        <Hero />
        <TrustBadges />
        <Services />
        <WhyChooseUs />
        <BeforeAfter />
        <Doctors />
        <GoogleRating />
        <Testimonials />
        <InsuranceSection />
        <ClinicTimeline />
        <BookingSteps />
        <FAQ />
        <Blog />
        <FeaturedIn />
        <MapSection />
        <Appointment />
      </main>

      <Footer />
      <WhatsAppButton />

      <a
        href="tel:+962790000000"
        className="fixed bottom-24 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/30 transition hover:bg-primary-dark md:bottom-24"
        aria-label="اتصل بنا"
      >
        <Icon name="Phone" size={24} />
      </a>

      <div className="fixed bottom-0 right-0 left-0 z-40 border-t border-gray-200 bg-white px-4 py-3 shadow-lg md:hidden">
        <div className="flex gap-3">
          <a
            href="tel:+962790000000"
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-green-500 px-4 py-3 text-sm font-bold text-white shadow"
          >
            <Icon name="Phone" size={16} /> اتصل الآن
          </a>
          <a
            href="#appointment"
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-bold text-white shadow"
          >
            <Icon name="CalendarDays" size={16} /> احجز موعد
          </a>
        </div>
      </div>

      <div className="mobile-bottom-spacer" />

      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="fixed bottom-6 left-1/2 z-50 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full bg-gray-900/80 text-white shadow-lg transition hover:bg-gray-900 md:bottom-8"
          aria-label="العودة للأعلى"
        >
          ↑
        </button>
      )}
    </>
  );
}
