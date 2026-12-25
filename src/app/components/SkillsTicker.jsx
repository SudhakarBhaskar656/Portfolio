const skills = [
  { name: "JavaScript", mark: "JS", color: "#f7df1e" },
  { name: "TypeScript", mark: "TS", color: "#3178c6" },
  { name: "React", mark: "⚛", color: "#61dafb" },
  { name: "Next.js", mark: "N", color: "#111827" },
  { name: "HTML", mark: "5", color: "#e34f26" },
  { name: "CSS", mark: "3", color: "#1572b6" },
  { name: "Node.js", mark: "JS", color: "#339933" },
  { name: "Express.js", mark: "EX", color: "#374151" },
  { name: "MongoDB", mark: "M", color: "#47a248" },
  { name: "MySQL", mark: "SQL", color: "#4479a1" },
  { name: "AWS", mark: "aws", color: "#ff9900" },
  { name: "EC2", mark: "EC2", color: "#ff9900" },
  { name: "VPC", mark: "VPC", color: "#ff9900" },
  { name: "IAM", mark: "IAM", color: "#ff9900" },
  { name: "Load Balancing", mark: "LB", color: "#ff9900" },
  { name: "Auto Scaling", mark: "AS", color: "#ff9900" },
  { name: "Docker", mark: "D", color: "#2496ed" },
  { name: "Jenkins", mark: "J", color: "#d24939" },
  { name: "Terraform", mark: "TF", color: "#844fba" },
  { name: "Kubernetes", mark: "K8s", color: "#326ce5" },
  { name: "Nginx", mark: "N", color: "#009639" },
  { name: "Git", mark: "git", color: "#f05032" },
  { name: "GitHub", mark: "GH", color: "#24292f" },
  { name: "VS Code", mark: "VS", color: "#007acc" },
  { name: "Postman", mark: "P", color: "#ff6c37" },
  { name: "npm", mark: "npm", color: "#cb3837" },
  { name: "Tailwind CSS", mark: "TW", color: "#06b6d4" },
  { name: "Bootstrap", mark: "B", color: "#7952b3" },
  { name: "REST APIs", mark: "API", color: "#0f766e" },
  { name: "JWT & OAuth", mark: "JWT", color: "#7c3aed" },
  { name: "CI/CD", mark: "↻", color: "#059669" },
  { name: "AI Integration", mark: "AI", color: "#0f766e" },
  { name: "Chatbot Development", mark: "BOT", color: "#0f766e" },
];

function SkillItems({ duplicate = false }) {
  return (
    <ul className="flex shrink-0 items-center gap-5 pr-5" aria-hidden={duplicate || undefined}>
      {skills.map((skill) => (
        <li key={`${duplicate ? "copy-" : ""}${skill.name}`} className="flex shrink-0 items-center gap-3 rounded-full border border-emerald-900/10 bg-white/70 px-4 py-3 shadow-sm">
          <span aria-hidden="true" className="grid h-9 min-w-9 place-items-center rounded-xl px-1 text-xs font-black" style={{ color: skill.color, backgroundColor: `${skill.color}18` }}>{skill.mark}</span>
          <span className="whitespace-nowrap text-base font-semibold text-slate-900">{skill.name}</span>
        </li>
      ))}
    </ul>
  );
}

export default function SkillsTicker() {
  return (
    <section id="stack" aria-label="Technologies from my resume" className="relative left-1/2 mt-4 w-screen -translate-x-1/2 overflow-hidden border-y border-emerald-900/10 bg-[#f1f7ef] py-5 text-slate-900">
      <div className="mb-3 px-6 text-center text-xs font-bold uppercase tracking-[0.22em] text-emerald-800">Technologies I work with</div>
      <div className="skill-marquee">
        <div className="skill-marquee__track" aria-label={skills.map((skill) => skill.name).join(", ")}>
          <SkillItems />
          <SkillItems duplicate />
        </div>
      </div>
    </section>
  );
}
