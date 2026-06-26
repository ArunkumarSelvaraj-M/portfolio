// ==========================================================================
// DATA
// ==========================================================================
const CONTACT_EMAIL = "arunkumarselvaraj.m@gmail.com";
const REDUCE_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const ROLES = [
  "DevOps Engineer",
  "Cloud Engineer",
  "AWS & GCP Specialist",
  "Terraform & Kubernetes"
];

const SKILL_CATEGORIES = [
  {
    name: "Cloud Platforms",
    color: "#6c63ff",
    skills: [
      { name: "AWS", icon: "fa-brands fa-aws" },
      { name: "GCP", icon: "fa-brands fa-google" }
    ]
  },
  {
    name: "DevOps & CI/CD",
    color: "#00d4ff",
    skills: [
      { name: "Jenkins", icon: "fa-brands fa-jenkins" },
      { name: "GitHub Actions", icon: "fa-brands fa-github" },
      { name: "GitLab CI/CD", icon: "fa-brands fa-gitlab" },
      { name: "AWS CodePipeline", icon: "fa-solid fa-diagram-project" },
      { name: "CodeBuild", icon: "fa-solid fa-hammer" },
      { name: "CodeDeploy", icon: "fa-solid fa-rocket" }
    ]
  },
  {
    name: "Infrastructure as Code",
    color: "#22c55e",
    skills: [
      { name: "Terraform", icon: "fa-solid fa-layer-group" },
      { name: "Ansible", icon: "fa-solid fa-robot" },
      { name: "Packer", icon: "fa-solid fa-box" }
    ]
  },
  {
    name: "Containers & Orchestration",
    color: "#f59e0b",
    skills: [
      { name: "Docker", icon: "fa-brands fa-docker" },
      { name: "Kubernetes", icon: "fa-solid fa-dharmachakra" },
      { name: "ECS Fargate", icon: "fa-brands fa-aws" },
      { name: "EKS", icon: "fa-brands fa-aws" },
      { name: "GKE", icon: "fa-brands fa-google" },
      { name: "Cloud Run", icon: "fa-solid fa-cloud-arrow-up" }
    ]
  },
  {
    name: "Monitoring & Security",
    color: "#ff6584",
    skills: [
      { name: "CloudWatch", icon: "fa-solid fa-chart-line" },
      { name: "AWS WAF", icon: "fa-solid fa-shield-halved" },
      { name: "Cloud Armor", icon: "fa-solid fa-shield" },
      { name: "SonarQube", icon: "fa-solid fa-magnifying-glass-chart" },
      { name: "Checkov", icon: "fa-solid fa-list-check" },
      { name: "Trivy", icon: "fa-solid fa-bug-slash" }
    ]
  },
  {
    name: "Networking & Databases",
    color: "#a78bfa",
    skills: [
      { name: "VPC", icon: "fa-solid fa-network-wired" },
      { name: "Route53", icon: "fa-solid fa-route" },
      { name: "Load Balancer", icon: "fa-solid fa-scale-balanced" },
      { name: "RDS", icon: "fa-solid fa-database" },
      { name: "Cloud SQL", icon: "fa-solid fa-database" },
      { name: "MySQL", icon: "fa-solid fa-database" }
    ]
  },
  {
    name: "Scripting & Tools",
    color: "#06b6d4",
    skills: [
      { name: "Shell Scripting", icon: "fa-solid fa-terminal" },
      { name: "Python", icon: "fa-brands fa-python" },
      { name: "Git", icon: "fa-brands fa-git-alt" },
      { name: "GitHub", icon: "fa-brands fa-github" },
      { name: "GitLab", icon: "fa-brands fa-gitlab" },
      { name: "Jira", icon: "fa-brands fa-jira" },
      { name: "Confluence", icon: "fa-brands fa-confluence" },
      { name: "Nginx", icon: "fa-solid fa-server" }
    ]
  }
];

const PROJECTS = [
  {
    title: "Sumisa Tech — AWS Platform",
    role: "DevOps / Cloud Platform Engineer",
    icon: "fa-brands fa-aws",
    color: "#FF9900",
    desc: "Modular AWS infrastructure with end-to-end CI/CD pipelines and zero-downtime deployments.",
    features: [
      "Built CI/CD with CodePipeline & CodeBuild — cut deploy time 40%",
      "Blue-green deployments on ECS Fargate",
      "Highly available VPC with public/private subnets"
    ],
    tags: ["AWS", "Terraform", "ECS Fargate", "CodePipeline", "ALB"]
  },
  {
    title: "Auto Cloud — Multi-Cloud Platform",
    role: "DevOps Engineer",
    icon: "fa-solid fa-cloud",
    color: "#00d4ff",
    desc: "Scalable automation platform spanning AWS, Azure, and GCP for a 12-member engineering team.",
    features: [
      "Automated provisioning — cut manual effort 60%",
      "Integrated Checkov & SonarQube for security",
      "Led standardization across multi-cloud workflows"
    ],
    tags: ["AWS", "Azure", "GCP", "Terraform", "GitHub Actions"]
  },
  {
    title: "GCP Landing Zone",
    role: "DevOps / Cloud Platform Engineer",
    icon: "fa-brands fa-google",
    color: "#4285F4",
    desc: "Enterprise-grade GCP Landing Zone with centralized networking and least-privilege IAM.",
    features: [
      "Shared VPC architecture & centralized networking",
      "GitLab CI/CD via Workload Identity Federation",
      "Remote Terraform state on GCS backend"
    ],
    tags: ["GCP", "Terraform", "GitLab CI/CD", "Shared VPC", "WIF"]
  },
  {
    title: "Tekfillo — EKS Platform",
    role: "DevOps / Cloud Platform Engineer",
    icon: "fa-solid fa-dharmachakra",
    color: "#326CE5",
    desc: "Kubernetes platform on EKS with blue-green cluster upgrades and automated image pipelines.",
    features: [
      "Blue-green EKS upgrades to minimize downtime",
      "Automated Docker builds via AWS ECR",
      "Jenkins CI/CD for multi-environment deploys"
    ],
    tags: ["AWS", "Terraform", "Jenkins", "EKS", "Docker"]
  },
  {
    title: "EMD Labely — Backend",
    role: "DevOps & Backend Engineer",
    icon: "fa-solid fa-box-archive",
    color: "#844FBA",
    desc: "FastAPI backend for automated shipping label processing, deployed serverless on Cloud Run.",
    features: [
      "REST APIs for order & shipment management",
      "Containerized deploys on GCP Cloud Run",
      "Cloud SQL for secure, scalable data storage"
    ],
    tags: ["Python FastAPI", "Cloud Run", "Cloud SQL", "Docker"]
  }
];

// ==========================================================================
// TYPING ANIMATION
// ==========================================================================
function startTypingRole() {
  const el = document.getElementById("typedRole");
  if (!el) return;

  if (REDUCE_MOTION) {
    el.textContent = ROLES[0];
    return;
  }

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const current = ROLES[roleIndex];

    if (!deleting) {
      charIndex++;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tick, 1600);
        return;
      }
      setTimeout(tick, 65);
    } else {
      charIndex--;
      el.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % ROLES.length;
        setTimeout(tick, 300);
        return;
      }
      setTimeout(tick, 35);
    }
  }
  tick();
}

// ==========================================================================
// SKILLS RENDER + FILTER
// ==========================================================================
function renderSkills(filter = "All") {
  const container = document.getElementById("skillCategories");
  container.innerHTML = "";

  const categories = filter === "All"
    ? SKILL_CATEGORIES
    : SKILL_CATEGORIES.filter(c => c.name === filter);

  categories.forEach((cat) => {
    const section = document.createElement("div");
    section.className = "skill-category";
    section.setAttribute("data-reveal", "");

    section.innerHTML = `
      <div class="skill-cat-head">
        <div class="skill-cat-bar" style="background:${cat.color}"></div>
        <h3 style="color:${cat.color}">${cat.name}</h3>
        <div class="skill-cat-rule" style="background:linear-gradient(90deg, ${cat.color}33, transparent)"></div>
        <span class="skill-cat-count" style="color:${cat.color}; background:${cat.color}1a; border:1px solid ${cat.color}40">${cat.skills.length} skills</span>
      </div>
      <div class="skill-cards-grid">
        ${cat.skills.map(s => `
          <div class="skill-card" style="--c:${cat.color}">
            <div class="skill-card-icon"><i class="${s.icon}"></i></div>
            <span class="skill-card-name">${s.name}</span>
            <span class="skill-card-dot"></span>
          </div>
        `).join("")}
      </div>
    `;
    container.appendChild(section);
  });

  initScrollReveal();
}

function initSkillFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      buttons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.getAttribute("data-cat");
      const color = btn.style.getPropertyValue("--c");
      btn.style.setProperty("--c", color || "#6c63ff");
      renderSkills(cat);
    });
  });
}

// ==========================================================================
// PROJECTS RENDER
// ==========================================================================
function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  grid.innerHTML = PROJECTS.map((p, i) => `
    <article class="project-card" data-reveal style="transition-delay:${(i % 3) * 0.08}s">
      <div class="project-strip" style="background:linear-gradient(90deg, ${p.color}, transparent)"></div>
      <div class="project-preview" style="background:linear-gradient(135deg, ${p.color}14, transparent)">
        <div class="project-preview-grid" style="background-image:linear-gradient(${p.color} 1px, transparent 1px), linear-gradient(90deg, ${p.color} 1px, transparent 1px)"></div>
        <div class="project-preview-icon" style="color:${p.color}; border-color:${p.color}55; background:${p.color}14">
          <i class="${p.icon}"></i>
        </div>
        <span class="project-status" style="color:${p.color}; background:${p.color}1a; border:1px solid ${p.color}40">
          <i class="fa-solid fa-circle-check"></i> Delivered
        </span>
        <span class="project-num" style="color:${p.color}">0${i + 1}</span>
      </div>
      <div class="project-body">
        <h3 class="project-title">${p.title}</h3>
        <div class="project-meta"><span>${p.role}</span></div>
        <p class="project-desc">${p.desc}</p>
        <div class="project-features">
          ${p.features.map(f => `<div class="project-feature"><i class="fa-solid fa-angle-right" style="color:${p.color}"></i><span>${f}</span></div>`).join("")}
        </div>
        <div class="project-tags">
          ${p.tags.map(t => `<span class="project-tag" style="color:${p.color}; background:${p.color}14; border:1px solid ${p.color}33">${t}</span>`).join("")}
        </div>
      </div>
    </article>
  `).join("");

  initScrollReveal();
}

// ==========================================================================
// SCROLL REVEAL
// ==========================================================================
function initScrollReveal() {
  const selector = "[data-anim], [data-reveal], [data-reveal-left], [data-reveal-right]";
  const els = document.querySelectorAll(selector);

  if (REDUCE_MOTION || !("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

  els.forEach(el => {
    if (!el.classList.contains("is-visible")) observer.observe(el);
  });
}

// ==========================================================================
// COUNTER ANIMATION (stat numbers)
// ==========================================================================
function initCounters() {
  const counters = document.querySelectorAll(".stat-num[data-count]");
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute("data-count"), 10);
    const suffix = el.getAttribute("data-suffix") || "";
    if (REDUCE_MOTION) {
      el.textContent = target + suffix;
      return;
    }
    let current = 0;
    const duration = 1200;
    const stepTime = 16;
    const steps = duration / stepTime;
    const increment = target / steps;

    function step() {
      current += increment;
      if (current >= target) {
        el.textContent = target + suffix;
        return;
      }
      el.textContent = Math.floor(current) + suffix;
      setTimeout(step, stepTime);
    }
    step();
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

// ==========================================================================
// NAVBAR: scroll state, active link, smooth scroll
// ==========================================================================
function initNav() {
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-link");
  const sections = document.querySelectorAll("main > section");
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const scrollTopBtn = document.getElementById("scrollTop");

  function onScroll() {
    navbar.classList.toggle("scrolled", window.scrollY > 20);
    scrollTopBtn.classList.toggle("visible", window.scrollY > 400);

    let current = "home";
    sections.forEach(sec => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom > 120) current = sec.id;
    });
    navLinks.forEach(link => {
      const isMatch = link.getAttribute("data-target") === current;
      if (link.classList.contains("nav-link")) link.classList.toggle("active", isMatch);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function goTo(targetId) {
    const target = document.getElementById(targetId);
    if (target) {
      const offset = 64;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: REDUCE_MOTION ? "auto" : "smooth" });
    }
  }

  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      goTo(link.getAttribute("data-target"));
      mobileMenu.classList.remove("open");
      hamburger.classList.remove("open");
    });
  });

  document.querySelectorAll("[data-target]").forEach(el => {
    if (el.classList.contains("nav-link") || el.classList.contains("mobile-link")) return;
    el.addEventListener("click", () => goTo(el.getAttribute("data-target")));
  });

  document.getElementById("logoBtn").addEventListener("click", () => goTo("home"));

  hamburger.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: REDUCE_MOTION ? "auto" : "smooth" });
  });
}

// ==========================================================================
// SCROLL PROGRESS BAR
// ==========================================================================
function initScrollProgressBar() {
  const bar = document.getElementById("scrollProgress");
  function update() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = pct + "%";
  }
  window.addEventListener("scroll", update, { passive: true });
  update();
}

// ==========================================================================
// FOOTER YEAR
// ==========================================================================
function setFooterYear() {
  document.getElementById("year").textContent = new Date().getFullYear();
}

// ==========================================================================
// INIT
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  startTypingRole();
  renderSkills("All");
  initSkillFilters();
  renderProjects();
  initScrollReveal();
  initCounters();
  initNav();
  initScrollProgressBar();
  setFooterYear();
});
