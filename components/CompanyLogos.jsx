import Image from "next/image";

const companies = [
  {
    name: "eFishery",
    eyebrow: "Logistics PM Support",
    logo: "/assets/companies/efishery-removebg.png",
  },
  {
    name: "Koltiva",
    eyebrow: "Traceability Product",
    logo: "/assets/companies/koltiva-removebg.png",
  },
  {
    name: "Weyoco",
    eyebrow: "B2B/B2C Platforms",
    logo: "/assets/companies/weyoco-removebg.png",
  },
  {
    name: "Nusantara Beta Studio",
    eyebrow: "Project Delivery",
    logo: "/assets/companies/nbs-removebg.png",
  },
  {
    name: "Bangkit Academy",
    eyebrow: "PM Mentorship",
    logo: "/assets/companies/bangkit-removebg.png",
  },
];

const CompanyLogos = ({ compact = false }) => {
  return (
    <div
      className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 ${
        compact ? "gap-3" : "gap-4"
      }`}
    >
      {companies.map((company) => (
        <div
          key={company.name}
          className="group flex min-h-[156px] flex-col justify-between rounded-lg border border-white/10 bg-[#232329] p-4 transition-colors duration-300 hover:border-accent/60"
          aria-label={company.name}
        >
          <div className="flex flex-col gap-3">
            <div className="relative flex h-24 w-full items-center justify-center">
              <div className="absolute inset-x-6 top-1/2 h-10 -translate-y-1/2 rounded-full bg-accent/0 blur-xl transition-colors duration-300 group-hover:bg-accent/15" />
              <Image
                src={company.logo}
                alt={`${company.name} logo`}
                fill
                sizes="(min-width: 1024px) 180px, (min-width: 640px) 45vw, 90vw"
                className="object-contain p-1 drop-shadow-[0_12px_24px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <p className="text-base font-semibold leading-tight text-white">
              {company.name}
            </p>
          </div>
          <p className="mt-4 text-xs leading-snug text-white/50">
            {company.eyebrow}
          </p>
        </div>
      ))}
    </div>
  );
};

export default CompanyLogos;
