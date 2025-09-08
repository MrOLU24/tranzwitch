import React from "react";
import FeatureCard from "./components/FeatureCard";

export default function Hero() {
  return (
    <div
      className="w-full min-h-screen bg-cover bg-center text-white flex flex-col"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(67,49,79,0.8) 0%, rgba(0,0,0,0.8) 100%), url('/bg-image.png')",
      }}
    >
      {/* Header*/}
      <div className="w-full">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32">
          <div className="pt-4 sm:pt-6">
            <div className="flex items-center space-x-2">
              <img
                src="/tranzwitch_icon.png"
                alt="Tranzwitch"
                className="w-6 h-6 sm:w-8 sm:h-8"
              />
              <span className="text-lg sm:text-xl font-bold">tranzwitch</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32 flex-1 flex items-center">
        <div className="flex flex-col lg:flex-row items-center justify-between py-8 sm:py-12 lg:py-20 w-full min-h-[calc(100vh-200px)] sm:min-h-[calc(100vh-220px)] lg:min-h-[calc(100vh-200px)]">
          {/* Left Side */}
          <div className="w-full lg:flex-1 max-w-full lg:max-w-2xl lg:mr-8 xl:mr-16 2xl:mr-20 text-center lg:text-left">
            <h1 className="text-2xl sm:text-2xl md:text-6xl lg:text-5xl xl:text-4xl 2xl:text-6xl font-extrabold leading-tight mb-4 sm:mb-6 px-2 sm:px-0">
              The Access You Don't <br /> Have — But Deserve.
            </h1>
            <p className="text-base sm:text-lg lg:text-xl text-gray-300 mb-6 sm:mb-8 max-w-md lg:max-w-lg mx-auto lg:mx-0 px-2 sm:px-0">
              Others Have Unlocked It Through Us. Nothing's Stopping You Now.
            </p>
            <button className="bg-white text-black font-semibold px-4 sm:px-8 py-2 sm:py-4 rounded-xl shadow-md hover:bg-gray-200 transition-colors text-sm sm:text-base">
              Be First To Know When We Launch
            </button>
          </div>

          {/* Right Side Feature Cards */}
          <div className="hidden md:flex flex-col sm:flex-row gap-4 sm:gap-6 mt-8 sm:mt-12 lg:mt-0 w-full lg:w-auto justify-center lg:justify-end">
            <FeatureCard image="/Exchange.jpg" cardType="exchange" />
            <FeatureCard image="/Online_payment.jpg" cardType="payment" />
          </div>
        </div>
      </div>

      <div className="w-full pb-4 sm:pb-6 lg:pb-8">
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 2xl:px-32">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6">
            <span className="text-xs sm:text-sm text-gray-300 font-medium whitespace-nowrap">
              Partners
            </span>

            <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 sm:px-6 py-2 sm:py-3 flex items-center space-x-2 sm:space-x-4 border border-white/10">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <span className="text-white font-bold text-sm sm:text-lg">
                  tecvator
                </span>

                <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center">
                  <img
                    src="/tranzwitch_icon.png"
                    alt="Tranzwitch"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-white rounded flex items-center justify-center overflow-hidden">
                  <img
                    src="/partner.jpg"
                    alt="Partner"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
