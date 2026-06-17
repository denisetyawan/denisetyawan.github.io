"use client";

import CountUp from "react-countup";

const stats = [
  {
    num: 10000,
    text: "Farmer records improved",
  },
  {
    num: 20,
    text: "Team members coordinated",
  },
  {
    num: 95,
    text: "On-time sprint delivery",
  },
  {
    num: 5,
    text: "Product domains handled",
  },
];

const Stats = () => {
  return (
    <section className="pt-12 pb-12 xl:pt-16 xl:pb-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 xl:gap-8 max-w-[80vw] mx-auto xl:max-w-none">
          {stats.map((item, index) => {
            return (
              <div
                className="flex min-h-[132px] flex-col items-center justify-center rounded-lg border border-white/10 bg-[#232329]/60 px-5 py-6 text-center xl:items-start xl:text-left"
                key={index}
              >
                <div className="flex items-baseline text-accent">
                  <CountUp
                    end={item.num}
                    duration={5}
                    delay={2}
                    className="text-4xl xl:text-5xl font-extrabold leading-none"
                  />
                  {item.num >= 95 && item.num < 1000 && (
                    <span className="text-4xl xl:text-5xl font-extrabold leading-none">
                      %
                    </span>
                  )}
                  {item.num === 10000 && (
                    <span className="text-4xl xl:text-5xl font-extrabold leading-none">
                      +
                    </span>
                  )}
                </div>
                <p className="mt-4 max-w-[190px] text-sm xl:text-base leading-snug text-white/80">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
