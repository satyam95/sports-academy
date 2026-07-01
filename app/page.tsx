import Hero from "@/components/Hero";
import WhySection from "@/components/WhySection";
import VideoSection from "@/components/VideoSection";
import StorySection from "@/components/StorySection";
import TeamsSection from "@/components/TeamsSection";
import BookingsFormSection from "@/components/BookingsFormSection";
import StatsSection from "@/components/StatsSection";
import PricingSection from "@/components/PricingSection";
import CTASection from "@/components/CTASection";
import TestimonialSection from "@/components/TestimonialSection";
import PlacesSection from "@/components/PlacesSection";
import ClassesSection from "@/components/ClassesSection";

export default function Home() {
  return (
    <main>
      <Hero />
      <WhySection />
      <VideoSection />
      <StorySection />
      <PlacesSection />
      <TeamsSection />
      <ClassesSection />
      <BookingsFormSection />
      <StatsSection />
      <PricingSection />
      <CTASection />
      <TestimonialSection />
    </main>
  );
}
