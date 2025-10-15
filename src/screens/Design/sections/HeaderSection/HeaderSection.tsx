import React, { useState } from "react";
import { Button } from "../../../../components/ui/button";

const navLinks = [
  { label: "Become a renter" },
  { label: "Rental deals" },
  { label: "How it work" },
  { label: "Why choose us" },
];

const searchFields = [
  {
    icon: "/vuesax-linear-location.svg",
    title: "Location",
    placeholder: "Search your location",
  },
  {
    icon: "/vuesax-linear-calendar.svg",
    title: "Pickup date",
    placeholder: "Tue 15 Feb, 09:00",
  },
  {
    icon: "/vuesax-linear-calendar.svg",
    title: "Return date",
    placeholder: "Thu 16 Feb, 11:00",
  },
];

export const HeaderSection = (): JSX.Element => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="relative w-full bg-white overflow-hidden min-h-[650px] lg:min-h-[750px]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20 xl:px-32 2xl:px-40 py-6 md:py-10">
        <nav className="flex items-center justify-between mb-10 md:mb-16 lg:mb-24">
          <div className="inline-flex items-center gap-2">
            <img className="w-6 h-[25.72px]" alt="Frame" src="/frame-11.svg" />
            <div className="[font-family:'Poppins',Helvetica] font-semibold text-[#1572d3] text-base lg:text-lg tracking-[0] leading-6 whitespace-nowrap">
              RENTCARS
            </div>
          </div>

          <div className="hidden lg:inline-flex items-center justify-center gap-6 xl:gap-10">
            {navLinks.map((link, index) => (
              <button
                key={index}
                className="[font-family:'Poppins',Helvetica] font-medium text-[#484848] text-sm xl:text-base tracking-[0] leading-6 whitespace-nowrap hover:text-[#1572d3] hover:scale-105 transition-all duration-200"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Mobile/Tablet Menu */}
          <div className="flex lg:hidden items-center gap-3">
            <button 
              className="text-[#484848] [font-family:'Poppins',Helvetica] font-medium text-sm tracking-[0] leading-6 whitespace-nowrap hover:text-[#1572d3] transition-colors duration-200"
            >
              Sign in
            </button>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex flex-col gap-1.5 w-8 h-8 items-center justify-center hover:bg-gray-100 rounded-lg transition-colors duration-200"
              aria-label="Toggle menu"
            >
              <span className={`w-6 h-0.5 bg-[#1572d3] rounded-full transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`w-6 h-0.5 bg-[#1572d3] rounded-full transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-6 h-0.5 bg-[#1572d3] rounded-full transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </button>
          </div>

          {/* Desktop Sign in/Sign up */}
          <div className="hidden lg:inline-flex items-center gap-3 md:gap-6">
            <button className="text-[#484848] [font-family:'Poppins',Helvetica] font-medium text-sm md:text-base tracking-[0] leading-6 whitespace-nowrap hover:text-[#1572d3] hover:scale-105 transition-all duration-200">
              Sign in
            </button>
            <Button className="h-auto px-4 py-2 md:px-6 lg:px-8 md:py-3 lg:py-4 bg-[#1572d3] rounded-lg hover:bg-[#1260b0] hover:shadow-lg hover:scale-105 transition-all duration-200 shadow-md">
              <span className="[font-family:'Poppins',Helvetica] font-medium text-sm md:text-base tracking-[0] leading-6 whitespace-nowrap">
                Sign up
              </span>
            </Button>
          </div>
        </nav>

        {/* Mobile Menu Dropdown */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? 'max-h-96 mb-8' : 'max-h-0'}`}>
          <div className="flex flex-col gap-4 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
            {navLinks.map((link, index) => (
              <button
                key={index}
                className="[font-family:'Poppins',Helvetica] font-medium text-[#484848] text-base tracking-[0] leading-6 text-left hover:text-[#1572d3] hover:translate-x-2 transition-all duration-200 py-2"
              >
                {link.label}
              </button>
            ))}
            <div className="border-t border-gray-200 pt-4 mt-2">
              <Button className="w-full h-auto px-6 py-3 bg-[#1572d3] rounded-lg hover:bg-[#1260b0] hover:shadow-lg hover:scale-105 transition-all duration-200 shadow-md">
                <span className="[font-family:'Poppins',Helvetica] font-medium text-base tracking-[0] leading-6 whitespace-nowrap">
                  Sign up
                </span>
              </Button>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="hidden xl:block absolute top-[-240px] right-[-160px] 2xl:right-[-294px] w-[574px] h-[800px] opacity-5">
            <img className="w-full h-full" alt="Frame" src="/frame-11.svg" />
          </div>

          <div className="hidden lg:block absolute top-[-20px] lg:top-[-30px] right-[-200px] lg:right-[-280px] xl:right-[-350px] 2xl:right-[-400px] w-[650px] lg:w-[750px] xl:w-[850px] h-auto z-0">
            <img
              className="w-full h-full object-contain drop-shadow-2xl"
              alt="Car"
              src="/car-2-1.png"
            />
          </div>

          <section className="relative z-10">
            <div className="flex flex-col items-start gap-6 md:gap-8 lg:gap-10 max-w-[600px]">
              <div className="relative w-full max-w-[500px]">
                <h1 className="[font-family:'Poppins',Helvetica] font-semibold text-3xl sm:text-4xl md:text-5xl lg:text-6xl tracking-[-0.5px] leading-tight md:leading-[56px] lg:leading-[68px]">
                  <span className="text-[#242424]">
                    Find, book and<br className="hidden sm:block" /> rent a car{" "}
                  </span>
                  <span className="text-[#1572d3]">Easily</span>
                </h1>
                <img
                  className="hidden md:block absolute top-[70px] lg:top-[90px] left-[260px] lg:left-[310px] w-[120px] lg:w-[150px] h-auto"
                  alt="Vector"
                  src="/vector-1.svg"
                />
              </div>

              <p className="w-full max-w-[450px] [font-family:'Poppins',Helvetica] font-normal text-[#272727] text-base md:text-lg lg:text-xl tracking-[0] leading-[26px] md:leading-[30px]">
                Get a car wherever and whenever you need it with your IOS and
                Android device.
              </p>

              <div className="gap-3 md:gap-4 inline-flex items-start">
                <img
                  className="w-[110px] h-[33px] sm:w-[130px] sm:h-[38px] md:w-[140px] md:h-[42px] cursor-pointer hover:opacity-80 hover:scale-105 transition-all duration-200"
                  alt="Download on App Store"
                  src="/image-2.png"
                />
                <img
                  className="w-[110px] h-[33px] sm:w-[130px] sm:h-[38px] md:w-[140px] md:h-[42px] cursor-pointer hover:opacity-80 hover:scale-105 transition-all duration-200"
                  alt="Get it on Google Play"
                  src="/image-3.png"
                />
              </div>
            </div>
          </section>

          <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4 lg:gap-6 p-4 md:p-5 lg:p-6 mt-12 md:mt-20 lg:mt-28 bg-white rounded-xl md:rounded-2xl shadow-[0px_8px_24px_rgba(18,93,172,0.15)] max-w-[1000px] border border-gray-100">
            {searchFields.map((field, index) => (
              <div
                key={index}
                className={`flex items-center gap-3 md:gap-4 flex-1 min-w-0 ${
                  index > 0 ? "md:pl-6 lg:pl-8 md:border-l border-t md:border-t-0 pt-4 md:pt-0 border-[#e0e0e0]" : ""
                }`}
              >
                <img className="w-8 h-8 md:w-9 md:h-9 flex-shrink-0" alt={field.title} src={field.icon} />
                <div className="flex flex-col gap-1 md:gap-2 min-w-0">
                  <div className="[font-family:'Poppins',Helvetica] font-semibold text-[#3d3d3d] text-sm md:text-base tracking-[0] leading-6">
                    {field.title}
                  </div>
                  <div className="[font-family:'Poppins',Helvetica] font-normal text-[#b5b5b5] text-xs md:text-sm tracking-[0] leading-[21px] truncate">
                    {field.placeholder}
                  </div>
                </div>
              </div>
            ))}

            <Button className="h-12 md:h-14 w-full md:w-auto md:px-8 lg:px-10 flex-shrink-0 bg-[#1572d3] rounded-lg hover:bg-[#1260b0] hover:shadow-xl hover:scale-105 transition-all duration-200 shadow-md">
              <span className="[font-family:'Poppins',Helvetica] font-semibold text-sm md:text-base tracking-[0] leading-6 whitespace-nowrap">
                Search
              </span>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
