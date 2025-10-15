import React from "react";
import { DownloadAppSection } from "./sections/DownloadAppSection";
import { FooterSection } from "./sections/FooterSection";
import { HeaderSection } from "./sections/HeaderSection";
import { HowItWorksSection } from "./sections/HowItWorksSection";
import { PopularRentalDealsSection } from "./sections/PopularRentalDealsSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { WhyChooseUsSection } from "./sections/WhyChooseUsSection";

export const Design = (): JSX.Element => {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <HeaderSection />
      <HowItWorksSection />
      <WhyChooseUsSection />
      <PopularRentalDealsSection />
      <TestimonialsSection />
      <DownloadAppSection />
      <FooterSection />
    </div>
  );
};
