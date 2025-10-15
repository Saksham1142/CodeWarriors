import React from "react";
import { Badge } from "../../../../components/ui/badge";

const features = [
  {
    icon: "/vuesax-bold-wallet.svg",
    title: "Best price guaranteed",
    description:
      "Find a lower price? We'll refund you 100%\nof the difference.",
  },
  {
    icon: "/vuesax-bold-user-tick.svg",
    title: "Experience driver",
    description:
      "Don't have driver? Don't worry, we have many\nexperienced driver for you.",
  },
  {
    icon: "/vuesax-bold-24-support.svg",
    title: "24 hour car delivery",
    description:
      "Book your car anytime and we will deliver it\ndirectly to you.",
  },
  {
    icon: "/vuesax-bold-messages-2.svg",
    title: "24/7 technical support",
    description:
      "Have a question? Contact Rentcars support\nany time when you have problem.",
  },
];

export const WhyChooseUsSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-white overflow-hidden py-16 md:py-24 lg:py-32">
      <img
        className="absolute w-[77.99%] h-[107.37%] top-[12.25%] left-[-24.03%] hidden lg:block pointer-events-none opacity-30"
        alt="Vector"
        src="/vector.svg"
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20 xl:px-32 2xl:px-40 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 xl:gap-20 items-center">
          <div className="relative order-2 lg:order-1 flex items-center justify-center lg:justify-start">
            <img
              className="w-full max-w-[550px] lg:max-w-[650px] h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              alt="Audi"
              src="/audi-1.png"
            />
          </div>

          <div className="flex flex-col items-start justify-center gap-10 md:gap-12 lg:gap-14 order-1 lg:order-2">
            <div className="flex flex-col w-full items-start justify-center gap-6 md:gap-7">
              <Badge className="inline-flex items-start gap-2 px-7 py-3 md:px-9 md:py-4 bg-[#1572d31a] rounded-lg hover:bg-[#1572d31a] h-auto">
                <span className="[font-family:'Poppins',Helvetica] font-semibold text-[#1572d3] text-xs md:text-sm tracking-[1px] leading-[21px] uppercase">
                  WHY CHOOSE US
                </span>
              </Badge>

              <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-[#1a1a1a] text-2xl md:text-3xl lg:text-4xl xl:text-[42px] tracking-[-0.5px] leading-tight md:leading-[50px]">
                We offer the best experience with our rental deals
              </h2>
            </div>

            <div className="flex flex-col items-start justify-center gap-7 md:gap-9 w-full">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start gap-4 md:gap-5 lg:gap-6 group hover:transform hover:translate-x-2 transition-all duration-300">
                  <div className="flex flex-col w-14 h-14 md:w-16 md:h-16 lg:w-[72px] lg:h-[72px] items-center justify-center gap-2 bg-[#ebf5ff] rounded-2xl flex-shrink-0 group-hover:bg-[#1572d3] transition-all duration-300">
                    <img
                      className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 group-hover:brightness-0 group-hover:invert transition-all duration-300"
                      alt={feature.title}
                      src={feature.icon}
                    />
                  </div>

                  <div className="flex flex-col items-start justify-center gap-2 md:gap-3 flex-1">
                    <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-[#1a1a1a] text-lg md:text-xl lg:text-[22px] tracking-[0] leading-[30px]">
                      {feature.title}
                    </h3>

                    <p className="[font-family:'Poppins',Helvetica] font-normal text-[#6d6d6d] text-sm md:text-base lg:text-lg tracking-[0] leading-[24px] md:leading-[27px] whitespace-pre-line">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
