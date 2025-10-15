import React from "react";
import { Separator } from "../../../../components/ui/separator";

const footerColumns = [
  {
    title: "Our Product",
    links: ["Career", "Car", "Packages", "Features", "Priceline"],
  },
  {
    title: "Resources",
    links: [
      "Download",
      "Help Centre",
      "Guides",
      "Partner Network",
      "Cruises",
      "Developer",
    ],
  },
  {
    title: "About Rentcars",
    links: [
      "Why choose us",
      "Our Story",
      "Investor Relations",
      "Press Center",
      "Advertise",
    ],
  },
];

const contactInfo = [
  {
    icon: "/vuesax-linear-location-1.svg",
    text: "25566 Hc 1, Glenallen, Alaska, 99588, USA",
  },
  {
    icon: "/vuesax-linear-call.svg",
    text: "+603 4784 273 12",
  },
  {
    icon: "/vuesax-linear-sms.svg",
    text: "rentcars@gmail.com",
  },
];

const socialIcons = [
  { src: "/vuesax-linear-facebook.svg", alt: "Facebook" },
  { src: "/vuesax-linear-instagram.svg", alt: "Instagram" },
  { src: "/vuesax-linear-youtube.svg", alt: "YouTube" },
];

export const FooterSection = (): JSX.Element => {
  return (
    <footer className="relative w-full bg-[#051c34] py-10 md:py-14 lg:py-20">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20 xl:px-32 2xl:px-40">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10 xl:gap-14 mb-10 md:mb-12">
        <div className="flex flex-col gap-6 md:gap-8 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2">
            <img className="w-6 h-[25.72px]" alt="Frame" src="/frame-11.svg" />
            <div className="[font-family:'Poppins',Helvetica] font-bold text-white text-base lg:text-lg tracking-[0] leading-6 whitespace-nowrap">
              RENTCARS
            </div>
          </div>

          <div className="flex flex-col gap-4 md:gap-5">
            {contactInfo.map((item, index) => (
              <div key={index} className="flex items-start gap-3 group hover:translate-x-1 transition-transform duration-200">
                <img
                  className="w-6 h-6 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-200"
                  alt={item.text}
                  src={item.icon}
                />
                <div
                  className={`[font-family:'Poppins',Helvetica] font-normal text-[#d5d5d5] text-sm md:text-base tracking-[0] leading-[24px] ${index === 0 ? "max-w-[240px]" : ""}`}
                >
                  {item.text}
                </div>
              </div>
            ))}
          </div>
        </div>

        {footerColumns.map((column, colIndex) => (
          <div key={colIndex} className="flex flex-col gap-6 md:gap-8">
            <div className="[font-family:'Poppins',Helvetica] font-semibold text-white text-base lg:text-lg leading-6 tracking-[0]">
              {column.title}
            </div>
            <div className="flex flex-col gap-3 md:gap-4">
              {column.links.map((link, linkIndex) => (
                <div
                  key={linkIndex}
                  className="[font-family:'Poppins',Helvetica] font-normal text-[#d5d5d5] text-sm md:text-base tracking-[0] leading-[24px] cursor-pointer hover:text-white hover:translate-x-1 transition-all duration-200"
                >
                  {link}
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="flex flex-col gap-6 md:gap-8">
          <div className="[font-family:'Poppins',Helvetica] font-semibold text-white text-base lg:text-lg tracking-[0] leading-6">
            Follow Us
          </div>
          <div className="flex items-center gap-4">
            {socialIcons.map((icon, index) => (
              <img
                key={index}
                className="w-7 h-7 cursor-pointer hover:opacity-80 hover:scale-110 transition-all duration-200"
                alt={icon.alt}
                src={icon.src}
              />
            ))}
          </div>
        </div>
      </div>

      <Separator className="bg-[#d5d5d5] opacity-20 mb-6 md:mb-8" />

      <div className="text-center [font-family:'Poppins',Helvetica] font-normal text-[#d5d5d5] text-xs md:text-sm tracking-[0] leading-[20px]">
        Copyright 2023 ・ Rentcars, All Rights Reserved
      </div>
      </div>
    </footer>
  );
};
