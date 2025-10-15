import { StarIcon } from "lucide-react";
import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Card, CardContent } from "../../../../components/ui/card";

const testimonials = [
  {
    id: 1,
    rating: "5.0",
    stars: 5,
    quote:
      "I have been using your services for 3 years. Your service is great, I will continue to use your service.",
    name: "Jenny Wilson",
    location: "From New York, US",
    image: "/rectangle-8.svg",
  },
  {
    id: 2,
    rating: "5.0",
    stars: 5,
    quote:
      "I feel very secure when using caretall's services. Your customer care team is very enthusiastic and the driver is always on time.",
    name: "Charlie Johnson",
    location: "From New York, US",
    image: "/rectangle-8.svg",
  },
  {
    id: 3,
    rating: "5.0",
    stars: 5,
    quote:
      "I feel very secure when using caretall's services. Your customer care team is very enthusiastic and the driver is always on time.",
    name: "Charlie Johnson",
    location: "From New York, US",
    image: "/rectangle-8-2.svg",
  },
];

export const TestimonialsSection = (): JSX.Element => {
  return (
    <section className="relative w-full bg-[#f7fbff] overflow-hidden py-16 md:py-24 lg:py-32">
      <img
        className="absolute top-[90px] left-[137px] w-[292px] h-[310px] hidden xl:block pointer-events-none opacity-30"
        alt="Decorative shape"
        src="/-.svg"
      />

      <img
        className="absolute top-[-70px] right-[106px] w-[279px] h-[297px] hidden xl:block pointer-events-none opacity-30"
        alt="Decorative shape"
        src="/--1.svg"
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20 xl:px-32 2xl:px-40 relative z-10">
        <div className="flex flex-col items-center gap-12 md:gap-20">
          <div className="flex flex-col items-center gap-5 md:gap-7">
            <Badge className="px-7 py-3 md:px-9 md:py-4 bg-[#1572d31a] text-[#1572d3] hover:bg-[#1572d31a] h-auto">
              <span className="[font-family:'Poppins',Helvetica] font-semibold text-xs md:text-sm tracking-[1px] leading-[21px] uppercase">
                TESTIMONIALS
              </span>
            </Badge>

            <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-[#1a1a1a] text-2xl md:text-3xl lg:text-4xl xl:text-[42px] tracking-[-0.5px] leading-tight md:leading-[50px] text-center px-4">
              What peole say about us?
            </h2>
          </div>

          <div className="flex flex-col items-center gap-8 md:gap-10 w-full">
            {testimonials.slice(0, 1).map((testimonial) => (
              <Card
                key={testimonial.id}
                className="flex flex-col lg:flex-row items-center bg-white rounded-2xl lg:rounded-3xl shadow-[0px_16px_32px_rgba(15,76,139,0.18)] border-0 overflow-hidden w-full max-w-[1100px] hover:shadow-[0px_20px_40px_rgba(15,76,139,0.25)] transition-all duration-300"
              >
                <CardContent className="flex flex-col lg:flex-row items-center p-0 w-full">
                  <img
                    className="w-full lg:w-[400px] xl:w-[500px] h-[350px] lg:h-[550px] object-cover flex-shrink-0"
                    alt={testimonial.name}
                    src={testimonial.image}
                  />

                  <div className="flex flex-col items-start justify-center gap-8 md:gap-10 lg:gap-12 p-8 md:p-10 lg:p-12 xl:p-16 flex-1">
                    <div className="flex flex-col items-start gap-5 md:gap-6">
                      <div className="[font-family:'Poppins',Helvetica] font-bold text-[#1572d3] text-5xl md:text-6xl lg:text-7xl tracking-[-1px] leading-tight">
                        {testimonial.rating}
                        <span className="text-xl md:text-2xl lg:text-3xl font-medium text-[#383838]"> stars</span>
                      </div>

                      <div className="flex items-start gap-1.5">
                        {Array.from({ length: testimonial.stars }).map(
                          (_, index) => (
                            <StarIcon
                              key={index}
                              className="w-6 h-6 md:w-7 md:h-7 fill-current text-yellow-400"
                            />
                          ),
                        )}
                      </div>
                    </div>

                    <div className="flex flex-col items-start gap-8 md:gap-10 lg:gap-12">
                      <p className="w-full max-w-[400px] [font-family:'Poppins',Helvetica] font-normal text-[#282828] text-base md:text-lg lg:text-xl tracking-[0] leading-[26px] md:leading-[30px]">
                        &quot;{testimonial.quote}&quot;
                      </p>

                      <div className="flex flex-col items-start gap-3 md:gap-4">
                        <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-[#1a1a1a] text-xl md:text-2xl lg:text-[28px] tracking-[0] leading-9">
                          {testimonial.name}
                        </h3>

                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#828282] text-sm md:text-base tracking-[0] leading-[21px]">
                          {testimonial.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
