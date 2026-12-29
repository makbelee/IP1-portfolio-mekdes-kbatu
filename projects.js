// js/projects.js
const PROJECTS = [
  {
    id: "campaign-calendar",
    title: "Local Brand Content Calendar",
    category: "social-campaigns",
    summary: "Monthly posting schedule, captions, and carousel layouts for consistent reach.",
    tools: ["Canva", "Content Strategy"],
    image: "images/project-1.jpg",
    url: "https://youtube.com/@zutopiaaa"
  },
  {
    id: "short-form-cuts",
    title: "Short-Form Reels & TikTok Edits",
    category: "short-form",
    summary: "Hook-driven pacing, subtitles, and audio polish delivered within 5-12 hours.",
    tools: ["CapCut", "Mobile Audio"],
    image: "images/project-2.jpg",
    url: "https://youtube.com/@zutopiaaa"
  },
  {
    id: "portfolio-site",
    title: "Multi-Page Portfolio Architecture",
    category: "code",
    summary: "Semantic HTML5, CSS custom properties, Grid/Flexbox, and vanilla JS validation.",
    tools: ["HTML5", "CSS3", "JavaScript"],
    image: "images/project-3.jpg",
    url: "index.html"
  }
];

const grid = document.getElementById("projects-grid");
const filterButtons = Array.from(document.querySelectorAll(".filter-btn"));

function renderProjects(category) {
  if (!grid) return;
  const items = category === "all"
    ? PROJECTS
    : PROJECTS.filter((item) => item.category === category);

  grid.replaceChildren();

  items.forEach((item) => {
    const article = document.createElement("article");
    article.className = "card";

    const img = document.createElement("img");
    img.src = item.image;
    img.alt = `${item.title} preview`;

    const body = document.createElement("div");
    body.className = "card__body";

    const h2 = document.createElement("h2");
    h2.textContent = item.title;

    const p = document.createElement("p");
    p.textContent = item.summary;

    const tags = document.createElement("ul");
    tags.className = "card__tags";
    item.tools.forEach((tool) => {
      const li = document.createElement("li");
      li.className = "tag";
      li.textContent = tool;
      tags.appendChild(li);
    });

    const link = document.createElement("a");
    link.className = "btn";
    link.href = item.url;
    link.textContent = "Open Sample";

    body.append(h2, p, tags, link);
    article.append(img, body);
    grid.appendChild(article);
  });
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selected = btn.dataset.filter || "all";
    filterButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    renderProjects(selected);
  });
});

renderProjects("all");