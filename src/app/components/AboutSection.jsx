"use client";
import React, { useTransition, useState } from "react";
import Image from "next/image";
import TabButton from "./TabButton";

const TAB_DATA = [
  {
    title: "Skills",
    id: "skills",
    content: (
      <div className="space-y-3 text-[#D1D5DB]">
        <p><strong className="text-white">Languages:</strong> JavaScript, TypeScript</p>
        <p><strong className="text-white">Frontend:</strong> React, Next.js, HTML, CSS, Tailwind CSS, Bootstrap</p>
        <p><strong className="text-white">Backend:</strong> Node.js, Express.js, REST APIs, JWT, OAuth</p>
        <p><strong className="text-white">Data:</strong> MongoDB, MySQL</p>
        <p><strong className="text-white">DevOps &amp; Cloud:</strong> Docker, CI/CD, Jenkins, Nginx, Kubernetes, Terraform, AWS EC2, VPC, IAM, load balancing, auto scaling</p>
        <p><strong className="text-white">Tools:</strong> Git, GitHub, Postman, VS Code, npm; AI integration and chatbot development</p>
      </div>
    ),
  },
  {
    title: "Experience",
    id: "experience",
    content: (
      <ul className="space-y-4 text-[#D1D5DB]">
        <li><strong className="text-white">Software Engineer · LOHCHAB Group</strong><br />Full time · May 2026 – Present</li>
        <li><strong className="text-white">Backend Developer · VVRM Technologies</strong><br />Freelancing · February 2026 – Present</li>
      </ul>
    ),
  },
  {
    title: "Education",
    id: "education",
    content: (
      <p className="text-[#D1D5DB]"><strong className="text-white">B.Tech, Computer Science Engineering</strong><br />IK Gujral Punjab Technical University, Jalandhar<br />August 2019 – July 2023</p>
    ),
  },
];

const AboutSection = () => {
  const [tab, setTab] = useState("skills");
  const [isPending, startTransition] = useTransition();
  const handleTabChange = (id) => startTransition(() => setTab(id));

  return (
    <section className="text-white" id="about">
      <div className="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-16 xl:px-16">
        <Image src="/images/about-green-desk.png" alt="A green themed software developer desk with code on screen" width={700} height={700} className="rounded-2xl" />
        <div className="mt-4 md:mt-0 text-left flex flex-col h-full">
          <h2 className="text-4xl font-bold text-white mb-4">About Me</h2>
          <p className="text-base lg:text-lg text-[#D1D5DB]">
            I&apos;m a software developer focused on backend engineering with Node.js, Express.js, MongoDB, and MySQL. I build RESTful APIs, JWT authentication, role based access controls, and scalable applications. My work spans HRMS, inventory management, marketplace and membership systems, and therapist booking platforms. I care about solving practical problems and writing clean, maintainable code, and I enjoy learning new technologies.
          </p>
          <div className="flex flex-row justify-start mt-8 flex-wrap gap-y-3">
            {TAB_DATA.map((item) => (
              <TabButton key={item.id} selectTab={() => handleTabChange(item.id)} active={tab === item.id}>{item.title}</TabButton>
            ))}
          </div>
          <div aria-busy={isPending} className="mt-8">{TAB_DATA.find((item) => item.id === tab)?.content}</div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
