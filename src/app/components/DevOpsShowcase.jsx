import Image from "next/image";

const examples = [
  {
    title: "Backend API",
    description: "An Express route example with query validation, a service call, JSON responses, and centralized error handling.",
    image: "/images/backend-api-example.png",
    alt: "Illustrative Express backend API route in a dark code editor",
  },
  {
    title: "Frontend React component",
    description: "A React component example showing API data fetching, loading and error states, and rendering a reusable list.",
    image: "/images/frontend-react-example.png",
    alt: "Illustrative React component in a dark code editor",
  },
  {
    title: "Docker container",
    description: "A small Node.js container example with production dependencies, a non-root user, and a clear runtime command.",
    image: "/images/devops-dockerfile.png",
    alt: "Illustrative Dockerfile in a dark code editor",
  },
  {
    title: "Jenkins CI/CD pipeline",
    description: "A sample pipeline that checks out source, runs tests, builds a Docker image, and shows a placeholder publish step.",
    image: "/images/devops-jenkins-pipeline.png",
    alt: "Illustrative Jenkins pipeline in a dark code editor",
  },
  {
    title: "Terraform infrastructure",
    description: "A small HCL example defining a VPC, subnet, and infrastructure output.",
    image: "/images/terraform-example.png",
    alt: "Illustrative Terraform HCL for an AWS VPC and subnet",
  },
  {
    title: "AWS CLI",
    description: "Read-only AWS CLI examples for checking identity, EC2 instances, VPCs, and auto scaling groups with sample data.",
    image: "/images/aws-cli-example.png",
    alt: "Illustrative AWS CLI commands with fictional sample output",
  },
];

export default function DevOpsShowcase() {
  return (
    <section id="devops" className="py-10 text-white">
      <div className="mb-5">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-emerald-400">Engineering workflow</p>
        <h2 className="text-3xl font-bold sm:text-4xl">Code &amp; deployment</h2>
        <p className="mt-3 max-w-2xl text-[#ADB7BE]">Illustrative backend, frontend, container, and CI/CD examples. No private source files or credentials are shown.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {examples.map((example) => (
          <article key={example.title} className="overflow-hidden rounded-xl border border-[#33353F] bg-[#181818]">
            <div className="relative aspect-[16/10] bg-[#111315]">
              <Image src={example.image} alt={example.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-contain" />
            </div>
            <div className="p-4">
              <h3 className="text-lg font-semibold">{example.title}</h3>
              <p className="mt-2 text-sm text-[#ADB7BE]">{example.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
