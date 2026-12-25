"use client";
import React, { useRef } from "react";
import ProjectCard from "./ProjectCard";
import { motion, useInView } from "framer-motion";

const projectsData = [
  {
    id: 1,
    title: "Pillsbag Online Pharmacy & Healthcare Delivery",
    description: "Online pharmacy and healthcare shopping platform for medicines, healthcare essentials, and baby care, with prescription upload and doorstep delivery in Rohtak.",
    image: "/images/projects/pillsbag.png",
    previewUrl: "https://pillsbag.com/",
    tag: ["All", "Web"],
  },
  {
    id: 2,
    title: "VidyalayaOS School ERP",
    description: "Cloud-based school management platform for student and staff records, attendance, fee collection, timetables, exams, report cards, and a responsive parent-student portal.",
    image: "/images/projects/vidyalayos.png",
    previewUrl: "https://vidyalayos.com/",
    tag: ["All", "Web"],
  },
  {
    id: 3,
    title: "MXM Info Marketplace & Membership Platform",
    description: "Node.js and Express APIs for marketplace, membership, and subscriptions, with MongoDB, JWT authentication, Razorpay payments and webhook verification, scheduled expiry jobs, email notifications, and Swagger documentation.",
    image: "/images/projects/mxm-marketplace.png",
    previewUrl: "https://www.mxminfo.com/",
    tag: ["All", "Backend"],
  },
  {
    id: 4,
    title: "Punarjeevan Therapist & Patient Booking Platform",
    description: "Backend APIs for therapist profiles, availability, and appointment booking, with MongoDB schemas, request validation, scheduling logic, and error handling.",
    image: "/images/projects/punarjeevan.png",
    previewUrl: "https://punarjeevanwellness.co.in/",
    tag: ["All", "Backend"],
  },
];

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const cardVariants = { initial: { y: 40, opacity: 0 }, animate: { y: 0, opacity: 1 } };

  return (
    <section id="projects">
       <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400 ">Project workon</p>
      <h2 className="text-4xl font-bold text-white mt-4 mb-8 md:mb-12">Selected Projects</h2>
      <ul ref={ref} className="grid md:grid-cols-2 gap-8 md:gap-12">
        {projectsData.map((project, index) => (
          <motion.li key={project.id} variants={cardVariants} initial="initial" animate={isInView ? "animate" : "initial"} transition={{ duration: 0.3, delay: index * 0.12 }}>
            <ProjectCard {...project} />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;
