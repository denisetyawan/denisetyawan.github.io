import { FiTrendingUp } from "react-icons/fi";

const projects = [
  {
    num: "01",
    category: "Product Management",
    company: "Weyoco",
    title: "Design System & Platform Flow Acceleration",
    description:
      "Accelerated design system development from a typical 2-4 week cycle to 3 days using AI-assisted workflows, while managing backlog, user stories, sprint planning, and end-to-end B2C, B2B, and Admin testing.",
    stack: ["PRD", "Backlog", "QA", "Mega Flow"],
    metric: "80-90%",
    metricLabel: "faster design system delivery",
  },
  {
    num: "02",
    category: "Project Management",
    company: "Nusantara Beta Studio",
    title: "Multi-Project Delivery & Internal Gen AI Tools",
    description:
      "Led 3 key projects across company profile websites, CMS, internal Gen AI tools, and a pawnshop app while coordinating 20+ developers, designers, QA, and system analysts.",
    stack: ["Agile", "Sprint Tracking", "Stakeholder Sync"],
    metric: "95%",
    metricLabel: "sprints delivered on time",
  },
  {
    num: "03",
    category: "Product Management",
    company: "Koltiva",
    title: "Traceability Data & Sync Dashboard",
    description:
      "Cleaned 10,000+ farmer records, designed Sync Dashboard UI, improved mobile UX flows, and delivered competitor benchmarking that influenced roadmap decisions.",
    stack: ["Data Cleaning", "Figma", "Benchmarking"],
    metric: "96%",
    metricLabel: "manual reconciliation time reduced",
  },
  {
    num: "04",
    category: "Product Support",
    company: "eFishery",
    title: "TMS Vendor Logistics Experience",
    description:
      "Designed TMS website UI for dedicated contract vendors, created product guidelines, interviewed logistics users, and analyzed vendor performance to improve delivery efficiency.",
    stack: ["UI/UX", "Guideline", "User Interview"],
    metric: "85%",
    metricLabel: "vendor adoption in two months",
  },
  {
    num: "05",
    category: "Mentorship",
    company: "Bangkit Academy",
    title: "Product Strategy Mentorship",
    description:
      "Mentored 8 students through product strategy, testing, debugging, industry networking, and final project presentation readiness.",
    stack: ["Mentoring", "Testing", "Product Strategy"],
    metric: "100%",
    metricLabel: "student project completion",
  },
];

const Work = () => {
  return (
    <section className="min-h-[80vh] py-12">
      <div className="container mx-auto">
        <div className="mb-10 text-center xl:text-left">
          <p className="mb-3 text-accent">Selected product impact</p>
          <h2 className="text-4xl font-bold">Case studies from real teams</h2>
          <p className="mt-4 max-w-[720px] text-white/60 mx-auto xl:mx-0">
            A snapshot of product, project, data, UX, and mentorship work across
            logistics, agriculture, edutech, and B2B/B2C platform teams.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project) => (
            <article
              key={project.num}
              className="relative overflow-hidden rounded-lg border border-white/10 bg-[#232329] p-6 transition-colors duration-300 hover:border-accent/60"
            >
              <div className="absolute right-5 top-4 text-6xl font-extrabold text-white/5">
                {project.num}
              </div>

              <div className="relative z-10 flex flex-col gap-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-accent">{project.company}</p>
                    <h3 className="mt-2 max-w-[460px] text-2xl font-bold leading-tight">
                      {project.title}
                    </h3>
                  </div>
                  <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-md bg-accent text-primary sm:flex">
                    <FiTrendingUp className="text-2xl" />
                  </div>
                </div>

                <p className="text-sm uppercase tracking-[0.18em] text-white/40">
                  {project.category}
                </p>
                <p className="text-white/60">{project.description}</p>

                <div className="flex flex-wrap gap-3">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/10 px-3 py-1 text-sm text-white/70"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-5">
                  <p className="text-5xl font-extrabold leading-none text-accent">
                    {project.metric}
                  </p>
                  <p className="mt-2 text-white/60">{project.metricLabel}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
