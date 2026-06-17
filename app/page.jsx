import { Button } from "@/components/ui/button";
import { FiDownload } from "react-icons/fi";

// components
import Social from "@/components/Social";
import Photo from "@/components/Photo";
import Stats from "@/components/Stats";
import CompanyLogos from "@/components/CompanyLogos";

const Home = () => {
  return (
    <section className="h-full">
      <div className="container mx-auto h-full">
        <div className="flex flex-col xl:flex-row items-center justify-between xl:pt-8 xl:pb-24">
          {/* text */}
          <div className="text-center xl:text-left order-2 xl:order-none">
            <span className="text-xl">Product & Project Manager</span>
            <h2 className="h2 mb-6">
              Hello I&apos;m <br /> <span className="text-accent">Denis Setiawan</span>
            </h2>
            <p className="max-w-[500px] mb-9 text-white/80">
              I build product clarity for startup teams, from PRDs and
              backlogs to sprint rituals, user flows, QA, and stakeholder
              alignment across agriculture, logistics, edutech, and B2B/B2C
              platforms.
            </p>
            {/* btn and socials */}
            <div className="flex flex-col xl:flex-row items-center gap-8">
              
              <a
                href="/assets/Denis Setiawan (Resume).pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="uppercase flex items-center gap-2">
                  <span>Download CV</span>
                  <FiDownload className="text-xl" />
                </Button>
              </a>

              <div className="mb-8 xl:mb-0">
                <Social
                  containerStyles="flex gap-6"
                  iconStyles="w-9 h-9 border border-accent rounded-full flex justify-center items-center text-accent text-base hover:bg-accent hover:text-primary hover:transition-all duration-500"
                />
              </div>
            </div>
          </div>
          {/* photo */}
          <div className="order-1 xl:order-none mb-8 xl:mb-0">
            <Photo />
          </div>
        </div>
      </div>
      <div className="container mx-auto mt-10 mb-2 xl:mt-0 xl:mb-0">
        <p className="mb-4 text-center text-sm uppercase tracking-[0.2em] text-white/40 xl:text-left">
          Product experience with
        </p>
        <CompanyLogos compact />
      </div>
      <Stats />
    </section>
  );
};

export default Home;
