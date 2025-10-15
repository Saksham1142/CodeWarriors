import React from "react";
import { Badge } from "../../../../components/ui/badge";
import { Button } from "../../../../components/ui/button";
import { Card, CardContent } from "../../../../components/ui/card";
import { Separator } from "../../../../components/ui/separator";

const carData = [
  {
    name: "Jaguar XE L P250",
    rating: "4.8",
    reviews: "2.436",
    passengers: "4 Passagers",
    transmission: "Auto",
    doors: "4 Doors",
    price: "$1,800",
    image: "/image-12.png",
    imageClasses: "top-[26px] left-6 w-52 h-[104px]",
  },
  {
    name: "Audi R8",
    rating: "4.6",
    reviews: "1.936",
    passengers: "2 Passagers",
    transmission: "Auto",
    doors: "2 Doors",
    price: "$2,100",
    image: "/audi-1-1.png",
    imageClasses: "top-9 left-6 w-[209px] h-[91px]",
  },
  {
    name: "BMW M3",
    rating: "4.5",
    reviews: "2.036",
    passengers: "4 Passagers",
    transmission: "Auto",
    doors: "4 Doors",
    price: "$1,600",
    image: "/image-13.png",
    imageClasses: "top-[31px] left-6 w-52 h-[97px]",
  },
  {
    name: "Lamborghini Huracan",
    rating: "4.3",
    reviews: "2.236",
    passengers: "2 Passagers",
    transmission: "Auto",
    doors: "2 Doors",
    price: "$2,300",
    image: "/image-11.png",
    imageClasses: "top-[38px] left-6 w-52 h-[85px]",
  },
];

export const PopularRentalDealsSection = (): JSX.Element => {
  return (
    <section className="w-full bg-white py-16 md:py-24 lg:py-32">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 lg:px-20 xl:px-32 2xl:px-40">
        <div className="flex flex-col items-center gap-12 md:gap-16 lg:gap-20">
        <header className="flex flex-col items-center gap-5 md:gap-7 max-w-3xl">
          <Badge className="px-7 py-3 md:px-9 md:py-4 bg-[#1572d31a] text-[#1572d3] hover:bg-[#1572d31a] text-xs md:text-sm font-semibold [font-family:'Poppins',Helvetica] tracking-[1px] uppercase">
            POPULAR RENTAL DEALS
          </Badge>

          <h2 className="[font-family:'Poppins',Helvetica] font-semibold text-[#1a1a1a] text-2xl md:text-3xl lg:text-4xl xl:text-[42px] tracking-[-0.5px] leading-tight md:leading-[50px] text-center px-4">
            Most popular cars rental deals
          </h2>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 w-full">
          {carData.map((car, index) => (
            <Card
              key={index}
              className="w-full max-w-[320px] mx-auto h-auto shadow-[0px_12px_28px_rgba(15,76,139,0.18)] rounded-2xl border-0 hover:shadow-[0px_16px_36px_rgba(15,76,139,0.25)] hover:scale-105 transition-all duration-300"
            >
              <CardContent className="p-0">
                <div className="relative w-full h-[155px] bg-white rounded-[16px_16px_0px_0px]">
                  <img
                    className={`absolute ${car.imageClasses}`}
                    alt={car.name}
                    src={car.image}
                  />
                </div>

                <div className="flex flex-col gap-6 pt-0 pb-6 px-6">
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col gap-3">
                      <h3 className="[font-family:'Poppins',Helvetica] font-medium text-neutral-800 text-base tracking-[0] leading-[17px]">
                        {car.name}
                      </h3>

                      <div className="flex items-center gap-1.5">
                        <img
                          className="w-[14.07px] h-[13.43px]"
                          alt="Star"
                          src="/star-1.svg"
                        />

                        <div className="[font-family:'Poppins',Helvetica] font-normal text-xs tracking-[0] leading-[17px]">
                          <span className="font-medium text-black">
                            {car.rating}
                          </span>
                          <span className="text-black"> </span>
                          <span className="text-[#7f7f7f]">
                            ({car.reviews} reviews)
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col w-full gap-2">
                      <div className="flex items-center gap-4 md:gap-[41px]">
                        <div className="flex items-center gap-1">
                          <img
                            className="w-5 h-5"
                            alt="Vuesax linear user"
                            src="/vuesax-linear-user.svg"
                          />

                          <span className="text-[#949494] text-xs leading-[17px] [font-family:'Poppins',Helvetica] font-normal tracking-[0]">
                            {car.passengers}
                          </span>
                        </div>

                        <div className="flex items-center gap-[5px]">
                          <img
                            className="w-5 h-5"
                            alt="Frame"
                            src="/frame-4.svg"
                          />

                          <span className="[font-family:'Poppins',Helvetica] font-normal text-[#949494] text-xs tracking-[0] leading-[17px]">
                            {car.transmission}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 md:gap-[19px]">
                        <div className="flex items-center gap-1">
                          <img
                            className="w-5 h-5"
                            alt="Frame"
                            src="/frame-1.svg"
                          />

                          <span className="[font-family:'Poppins',Helvetica] font-normal text-[#949494] text-xs tracking-[0] leading-[17px]">
                            Air Conditioning
                          </span>
                        </div>

                        <div className="flex items-center gap-[5px]">
                          <img
                            className="w-5 h-5"
                            alt="Frame"
                            src="/frame.svg"
                          />

                          <span className="text-[#949494] text-xs leading-[17px] [font-family:'Poppins',Helvetica] font-normal tracking-[0]">
                            {car.doors}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-6">
                    <Separator className="w-full" />

                    <div className="flex w-full items-center justify-between">
                      <span className="[font-family:'Poppins',Helvetica] font-normal text-[#595959] text-sm tracking-[0] leading-[17px]">
                        Price
                      </span>

                      <div className="[font-family:'Poppins',Helvetica] font-normal text-base tracking-[0] leading-[17px]">
                        <span className="font-semibold text-[#292929]">
                          {car.price}
                        </span>
                        <span className="text-black"> </span>
                        <span className="text-[#9c9c9c] text-sm">/day</span>
                      </div>
                    </div>

                    <Button className="w-full h-10 bg-[#1572d3] hover:bg-[#1260b0] hover:shadow-lg hover:scale-105 rounded-lg [font-family:'Poppins',Helvetica] font-medium text-white text-sm tracking-[0] leading-[17px] transition-all duration-200">
                      Rent Now
                      <img
                        className="w-5 h-5 ml-2"
                        alt="Vuesax linear arrow"
                        src="/vuesax-linear-arrow-right.svg"
                      />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Button
          variant="outline"
          className="w-full max-w-[240px] h-12 md:h-14 rounded-lg border-2 border-[#e0e0e0] [font-family:'Poppins',Helvetica] font-semibold text-[#4d4d4d] text-sm md:text-base tracking-[0] leading-[18.2px] hover:bg-[#1572d3] hover:text-white hover:border-[#1572d3] hover:scale-105 hover:shadow-lg transition-all duration-300"
        >
          Show all vehicles
          <img
            className="w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1"
            alt="Vuesax linear arrow"
            src="/vuesax-linear-arrow-right.svg"
          />
        </Button>
        </div>
      </div>
    </section>
  );
};
