import Image from "next/image";
import PlacesSlider from "@/components/PlacesSlider";
import TestimonialSlider from "@/components/TestimonialSlider";
import ProgramsAccordion from "@/components/ProgramsAccordion";
import Hero from "@/components/Hero";
import WhySection from "@/components/WhySection";
import VideoSection from "@/components/VideoSection";
import StorySection from "@/components/StorySection";
import TeamsSection from "@/components/TeamsSection";
import BookingsFormSection from "@/components/BookingsFormSection";
import StatsSection from "@/components/StatsSection";
import PricingSection from "@/components/PricingSection";
import CTASection from "@/components/CTASection";

export default function Home() {
  return (
    <main>
      <Hero />
      <WhySection />
      <VideoSection />
      <StorySection />
      <section className="py-20">
        <div className="container mx-auto">
          <div className="space-y-14">
            <div className="flex items-end gap-16">
              <div className="w-1/2">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary w-2 h-2 rounded-full" />
                    <div className="text-black text-base leading-160 font-dm">
                      Courts
                    </div>
                  </div>
                  <h2 className="text-black text-6xl font-bold leading-110">
                    YOUR TENNIS SPACES
                  </h2>
                </div>
              </div>
              <div className="w-1/2">
                <p className="text-right text-black-400 text-base leading-160 font-dm">
                  Play on world-class courts designed for every player’s needs.
                </p>
              </div>
            </div>
            <PlacesSlider />
          </div>
        </div>
      </section>
      <TeamsSection />
      <section className="py-20">
        <div className="container mx-auto">
          <div className="w-full flex justify-between gap-15">
            <div className="w-[40%]">
              <div className="h-full flex flex-col gap-10 justify-between">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary w-2 h-2 rounded-full" />
                    <div className="text-black text-base leading-160 font-dm">
                      Classes
                    </div>
                  </div>
                  <h2 className="text-black text-6xl font-bold leading-110">
                    TRAINING PROGRAMS FOR EVERY PLAYER
                  </h2>
                  <p className="text-black-400 leading-160 text-base font-dm">
                    Flexible programs designed for every age, skill level, and
                    goal—helping you grow step by step.
                  </p>
                </div>
                <div className="w-full h-60 rounded-3xl relative overflow-hidden">
                  <Image
                    src="/images/classes_main.jpg"
                    alt="Hero Background"
                    fill
                    priority
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="w-[60%]">
              <ProgramsAccordion />
            </div>
          </div>
        </div>
      </section>
      <BookingsFormSection />
      <StatsSection />
      <PricingSection />
      <CTASection />
      <section className="py-20">
        <div className="container mx-auto">
          <div className="space-y-14">
            <div className="flex items-end gap-16">
              <div className="w-1/2">
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary w-2 h-2 rounded-full" />
                    <div className="text-black text-base leading-160 font-dm">
                      Testimonial
                    </div>
                  </div>
                  <h2 className="text-black text-6xl font-bold leading-110">
                    WHAT PLAYERS SAY
                  </h2>
                </div>
              </div>
              <div className="w-1/2">
                <p className="text-right text-black-400 text-base leading-160 font-dm">
                  See how bouncy helps players build skills and confidence.
                </p>
              </div>
            </div>
            <TestimonialSlider />
          </div>
        </div>
      </section>
    </main>
  );
}
