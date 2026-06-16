const companies = [
  {
    name: "eFishery",
    eyebrow: "Logistics PM Support",
    mark: "eF",
  },
  {
    name: "Koltiva",
    eyebrow: "Traceability Product",
    mark: "Ko",
  },
  {
    name: "Weyoco",
    eyebrow: "B2B/B2C Platforms",
    mark: "Wy",
  },
  {
    name: "Nusantara Beta Studio",
    eyebrow: "Project Delivery",
    mark: "NB",
  },
  {
    name: "Bangkit Academy",
    eyebrow: "PM Mentorship",
    mark: "Ba",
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
          className="group flex min-h-[108px] flex-col justify-between rounded-lg border border-white/10 bg-[#232329] p-4 transition-colors duration-300 hover:border-accent/60"
          aria-label={company.name}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white text-sm font-extrabold tracking-normal text-primary group-hover:bg-accent">
              {company.mark}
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
