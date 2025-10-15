import React from "react";
import { Badge } from "../../../../components/ui/badge";

export const DownloadAppSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-white overflow-hidden py-16 md:py-24 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20 xl:px-32 2xl:px-40 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 md:gap-16 xl:gap-20">
          <div className="flex flex-col items-start gap-7 md:gap-10 max-w-[650px]">
            <div className="flex flex-col items-start gap-5 md:gap-7">
              <Badge className="px-7 py-3 md:px-9 md:py-4 bg-[#1572d31a] text-[#1572d3] hover:bg-[#1572d31a] text-xs md:text-sm font-semibold [font-family:'Poppins',Helvetica] tracking-[1px] uppercase">
                DOWNLOAD
              </Badge>

              <h2 className="[font-family:'Poppins',Helvetica] font-bold text-3xl md:text-4xl lg:text-5xl xl:text-[56px] leading-tight md:leading-[60px] xl:leading-[72px] tracking-[-0.5px]">
                <span className="text-[#282828]">
                  Download Rentcars App for{" "}
                </span>
                <span className="text-[#1572d3]">FREE</span>
              </h2>
            </div>

            <p className="[font-family:'Poppins',Helvetica] font-normal text-[#3d3d3d] text-base md:text-lg lg:text-xl leading-[26px] md:leading-[30px]">
              For faster, easier booking and exclusive deals.
            </p>

            <div className="flex items-start gap-4 md:gap-5">
              <img
                className="w-[140px] h-[42px] md:w-[160px] md:h-[48px] lg:w-[180px] lg:h-[54px] cursor-pointer hover:opacity-80 hover:scale-110 hover:shadow-lg transition-all duration-200"
                alt="Download on App Store"
                src="/image-2-1.png"
              />
              <img
                className="w-[140px] h-[42px] md:w-[160px] md:h-[48px] lg:w-[180px] lg:h-[54px] cursor-pointer hover:opacity-80 hover:scale-110 hover:shadow-lg transition-all duration-200"
                alt="Get it on Google Play"
                src="/image-3-1.png"
              />
            </div>
          </div>

          <div className="relative w-full max-w-[450px] md:max-w-[550px] lg:max-w-[650px] h-[350px] md:h-[480px] lg:h-[580px] flex-shrink-0">
            <img
              className="absolute top-0 left-0 w-full h-full object-contain"
              alt="Shadow"
              src="/shadow.png"
            />
            <img
              className="absolute top-0 left-0 w-full h-full object-contain"
              alt="Main"
              src="/main.png"
            />
            <img
              className="absolute top-5 md:top-8 left-[20px] md:left-[30px] w-[85%] md:w-[90%] h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
              alt="iPhone 14 Pro mockup"
              src="/iphone-14-pro-space-black-mockup-label.png"
            />
          </div>
        </div>
      </div>

      <img
        className="absolute w-[62.01%] h-[136.80%] top-[-18.60%] left-[-16.94%] pointer-events-none hidden xl:block opacity-20"
        alt="Vector"
        src="/vector.svg"
      />
    </section>
  );
};
