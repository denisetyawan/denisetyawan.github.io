"use client";

import Image from "next/image";

// about data
const about = {
  title: "About me",
  description:
    "Product and project manager focused on turning messy operational problems into clear product flows, measurable delivery plans, and user-centered solutions.",
  info: [
    {
      fieldName: "Name",
      fieldValue: "Denis Setiawan",
    },
    {
      fieldName: "Phone",
      fieldValue: "081215146102",
    },
    {
      fieldName: "Experience",
      fieldValue: "1+ Year",
    },
    {
      fieldName: "Role",
      fieldValue: "Product Manager",
    },
    {
      fieldName: "Nationality",
      fieldValue: "Indonesian",
    },
    {
      fieldName: "Email",
      fieldValue: "denisetyawanseven@gmail.com",
    },
    {
      fieldName: "Location",
      fieldValue: "Jakarta Selatan",
    },
    {
      fieldName: "Languages",
      fieldValue: "Indonesian, English",
    },
  ],
};

// experience data
const experience = {
  icon: "/assets/resume/badge.svg",
  title: "My experience",
  description:
    "Hands-on PM and project delivery experience across B2C, B2B, admin platforms, logistics, agriculture traceability, edutech mentorship, and internal AI tools.",
  items: [
    {
      company: "Weyoco",
      position: "Product Manager Intern",
      duration: "Jan 2026 - Apr 2026",
    },
    {
      company: "Nusantara Beta Studio",
      position: "Project Manager",
      duration: "Jun 2025 - Dec 2025",
    },
    {
      company: "Koltiva",
      position: "Product Management Intern",
      duration: "Jul 2024 - Jan 2025",
    },
    {
      company: "eFishery",
      position: "Product Manager Support Intern",
      duration: "Oct 2023 - Jan 2024",
    },
    {
      company: "Bangkit Academy",
      position: "Project Manager Mentor",
      duration: "Sep 2023 - Dec 2023",
    },
    {
      company: "BEM FIKTI Gunadarma",
      position: "Head of Social and Politics Division",
      duration: "Aug 2022 - Aug 2023",
    },
  ],
};

// education data
const education = {
  icon: "/assets/resume/cap.svg",
  title: "My education",
  description:
    "Academic foundation in information systems with product management achievements and organizational leadership experience.",
  items: [
    {
      institution: "Gunadarma University",
      degree: "Bachelor of Information System, GPA 3.57/4.00",
      duration: "Sep 2019 - Nov 2024",
    },
    {
      institution: "GDSC Indonesia",
      degree: "Top 10 Projects - Hackfest",
      duration: "2022",
    },
    {
      institution: "Internnet",
      degree: "Product Management Mentee, selected from 1500+ registrants",
      duration: "2022",
    },
    {
      institution: "BEM FIKTI Gunadarma",
      degree: "Legal Research and Strategic Action Staff",
      duration: "Aug 2020 - Aug 2021",
    },
    {
      institution: "BEM FIKTI Gunadarma",
      degree: "Head of Social and Politics Division",
      duration: "Aug 2022 - Aug 2023",
    },
  ],
};

// skills data
const skills = {
  title: "My skills",
  description:
    "Product management toolkit for discovery, delivery, analysis, documentation, and basic implementation literacy.",
  skillList: [
    {
      name: "Product Management",
      logo: "/assets/skills/logos/product-management.svg",
    },
    { name: "Jira", logo: "/assets/skills/logos/jira.svg" },
    { name: "Figma", logo: "/assets/skills/logos/figma.svg" },
    { name: "Miro", logo: "/assets/skills/logos/miro.svg" },
    { name: "Whimsical", logo: "/assets/skills/logos/whimsical.svg" },
    { name: "Tableau", logo: "/assets/skills/logos/tableau.svg" },
    { name: "SQL", logo: "/assets/skills/logos/sql.svg" },
    { name: "Airtable", logo: "/assets/skills/logos/airtable.svg" },
    { name: "Excel", logo: "/assets/skills/logos/excel.svg" },
    { name: "Python Basic", logo: "/assets/skills/logos/python.svg" },
    { name: "HTML/CSS", logo: "/assets/skills/logos/html-css.svg" },
    { name: "Tailwind CSS", logo: "/assets/skills/logos/tailwindcss.svg" },
  ],
};

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { ScrollArea } from "@/components/ui/scroll-area";
import { motion } from "framer-motion";

const Resume = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
      }}
      className="min-h-[80vh] flex items-center justify-center py-12 xl:py-0"
    >
      <div className="container mx-auto">
        <Tabs
          defaultValue="experience"
          className="flex flex-col xl:flex-row gap-[60px]"
        >
          <TabsList className="flex flex-col w-full max-w-[380px] mx-auto xl:mx-0 gap-6">
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="about">About me</TabsTrigger>
          </TabsList>

          {/* content */}
          <div className="min-h-[70vh] w-full">
            {/* experience */}
            <TabsContent value="experience" className="w-full">
              <div className="flex flex-col gap-[30px] text-center xl:text-left">
                <h3 className="text-4xl font-bold">{experience.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">
                  {experience.description}
                </p>
                <ScrollArea className="h-[400px]">
                  <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                    {experience.items.map((item, index) => {
                      return (
                        <li
                          key={index}
                          className="bg-[#232329] min-h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1"
                        >
                          <span className="text-accent">{item.duration}</span>
                          <h3 className="text-xl max-w-[260px] min-h-[60px] text-center lg:text-left">
                            {item.position}
                          </h3>
                          <div className="flex items-center gap-3">
                            {/* dot */}
                            <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                            <p className="text-white/60">{item.company}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>

            {/* education */}
            <TabsContent value="education" className="w-full">
              <div className="flex flex-col gap-[30px] text-center xl:text-left">
                <h3 className="text-4xl font-bold">{education.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">
                  {education.description}
                </p>
                <ScrollArea className="h-[400px]">
                  <ul className="grid grid-cols-1 lg:grid-cols-2 gap-[30px]">
                    {education.items.map((item, index) => {
                      return (
                        <li
                          key={index}
                          className="bg-[#232329] min-h-[184px] py-6 px-10 rounded-xl flex flex-col justify-center items-center lg:items-start gap-1"
                        >
                          <span className="text-accent">{item.duration}</span>
                          <h3 className="text-xl max-w-[260px] min-h-[60px] text-center lg:text-left">
                            {item.degree}
                          </h3>
                          <div className="flex items-center gap-3">
                            {/* dot */}
                            <span className="w-[6px] h-[6px] rounded-full bg-accent"></span>
                            <p className="text-white/60">{item.institution}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </ScrollArea>
              </div>
            </TabsContent>

            {/* skills */}
            <TabsContent value="skills" className="w-full h-full">
              <div className="flex flex-col gap-[30px]">
                <div className="flex flex-col gap-[30px] text-center xl:text-left">
                  <h3 className="text-4xl font-bold">{skills.title}</h3>
                  <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">
                    {skills.description}
                  </p>
                </div>
                <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 xl:gap-[30px]">
                  {skills.skillList.map((skill, index) => {
                    return (
                      <li
                        key={index}
                        className="group min-h-[142px] rounded-xl bg-[#232329] px-4 py-5 flex flex-col items-center justify-center gap-4 text-center text-lg font-semibold text-white/80 transition-colors duration-300 hover:text-accent"
                      >
                        <div className="relative h-12 w-12 transition-transform duration-300 group-hover:scale-110">
                          <Image
                            src={skill.logo}
                            alt={`${skill.name} logo`}
                            fill
                            sizes="48px"
                            className="object-contain"
                          />
                        </div>
                        <span>{skill.name}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </TabsContent>

            {/* about */}
            <TabsContent
              value="about"
              className="w-full text-center xl:text-left"
            >
              <div className="flex flex-col gap-[30px]">
                <h3 className="text-4xl font-bold">{about.title}</h3>
                <p className="max-w-[600px] text-white/60 mx-auto xl:mx-0">
                  {about.description}
                </p>
                <ul className="grid grid-cols-1 xl:grid-cols-2 gap-y-6 max-w-[620px] mx-auto xl:mx-0">
                  {about.info.map((item, index) => {
                    return (
                      <li
                        key={index}
                        className="flex items-center justify-center xl:justify-start gap-4"
                      >
                        <span className="text-white/60">{item.fieldName}</span>
                        <span className="text-xl">{item.fieldValue}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </motion.div>
  );
};

export default Resume;
