import React from "react";
import { Badge } from "../../../../components/ui/badge";

const steps = [
  {
    icon: "/vuesax-bold-location-tick.svg",
    title: "Choose location",
    description: "Choose your and find\nyour best car",
  },
  {
    icon: "/vuesax-bold-calendar.svg",
    title: "Pick-up date",
    description: "Select your pick up date and\ntime to book your car",
  },
  {
    icon: "/vuesax-bold-car.svg",
    title: "Book your car",
    description: "Book your car and we will deliver\nit directly to you",
  },
];

const carBrands = [{ src: "/frame-29.svg", alt: "Car brands" }];

export const HowItWorksSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-white overflow-hidden py-16 md:py-24 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20 xl:px-32 2xl:px-40">
        <div className="flex flex-col items-center gap-16 md:gap-24 lg:gap-40">
        <div className="flex flex-col items-center justify-center gap-12 md:gap-20 w-full">
          <div className="flex flex-col items-center gap-5 md:gap-7 max-w-3xl">
            <Badge className="bg-[#1572d31a] text-[#1572d3] hover:bg-[#1572d31a] px-7 py-3 md:px-9 md:py-4 rounded-lg h-auto">
              <span className="[font-family:'Poppins',Helvetica] font-semibold text-xs md:text-sm tracking-[1px] leading-[21px] uppercase">
                HOW IT WORK
              </span>
            </Badge>

            <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-[#1a1a1a] text-2xl md:text-3xl lg:text-4xl xl:text-[42px] text-center tracking-[-0.5px] leading-tight md:leading-[50px] px-4">
              Rent with following 3 working steps
            </h2>
          </div>

          <div className="flex items-start justify-center gap-8 md:gap-12 lg:gap-16 xl:gap-24 2xl:gap-32 flex-wrap w-full">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col gap-6 md:gap-8 lg:gap-10 items-center max-w-[280px] group">
                <div className="flex flex-col w-24 h-24 md:w-32 md:h-32 lg:w-36 lg:h-36 items-center justify-center gap-2 bg-[#ebf5ff] rounded-2xl lg:rounded-3xl transition-all duration-300 group-hover:bg-[#1572d3] group-hover:scale-105 group-hover:shadow-lg">
                  <img className="w-11 h-11 md:w-14 md:h-14 lg:w-16 lg:h-16 transition-all duration-300 group-hover:brightness-0 group-hover:invert" alt={step.title} src={step.icon} />
                </div>

                <div className="flex flex-col items-center justify-center gap-4 md:gap-5">
                  <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-[#1a1a1a] text-lg md:text-xl lg:text-2xl tracking-[0] leading-[30px] text-center">
                    {step.title}
                  </h3>

                  <p className="[font-family:'Poppins',Helvetica] font-normal text-[#6d6d6d] text-sm md:text-base lg:text-lg text-center tracking-[0] leading-[24px] md:leading-[27px] whitespace-pre-line">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {carBrands.map((brand, index) => (
          <img
            key={index}
            className="flex-shrink-0 w-full max-w-[90%] md:max-w-full h-auto"
            alt={brand.alt}
            src={brand.src}
          />
        ))}
        </div>
      </div>
    </section>
  );
};
