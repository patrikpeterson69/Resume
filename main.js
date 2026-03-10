const { name, titles, about, contact, achievements, experience, education, skills, interests } = cvData;

// --- Helpers ---

function el(tag, classes = "", html = "") {
  const e = document.createElement(tag);
  if (classes) e.className = classes;
  if (html) e.innerHTML = html;
  return e;
}

function sectionHeading(text) {
  return el("h2", "text-2xl font-bold mb-6 border-b border-gray-200 pb-2", text);
}

function section(id, content) {
  const s = el("section", "");
  s.id = id;
  s.appendChild(content);
  return s;
}

// --- Navbar ---

function renderNavbar() {
  const nav = document.getElementById("navbar");
  nav.className = "sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm";

  const links = [
    { href: "#om-mig", label: "Om mig" },
    { href: "#erfarenhet", label: "Erfarenhet" },
    { href: "#utbildning", label: "Utbildning" },
    { href: "#kompetenser", label: "Kompetenser" },
    { href: "#kontakt", label: "Kontakt" },
  ];

  const inner = el("div", "max-w-4xl mx-auto px-6 py-4 flex items-center justify-between");
  inner.appendChild(el("span", "font-bold text-lg tracking-tight text-gray-900", name));

  const linkGroup = el("div", "flex gap-6 text-sm font-medium text-gray-500");
  links.forEach(({ href, label }) => {
    const a = el("a", "hover:text-blue-600 transition-colors", label);
    a.href = href;
    linkGroup.appendChild(a);
  });

  inner.appendChild(linkGroup);
  nav.appendChild(inner);
}

// --- Hero ---

function renderHero(app) {
  const header = el("header", "text-center space-y-3");
  header.appendChild(el("h1", "text-5xl font-extrabold tracking-tight text-gray-900", name));
  header.appendChild(el("p", "text-xl text-blue-600 font-medium", titles.join(" · ")));

  const contactLine = el("div", "flex justify-center gap-4 text-sm text-gray-500 pt-1 flex-wrap");

  const contactItems = [
    { text: contact.email, href: `mailto:${contact.email}` },
    { text: "·" },
    { text: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
    { text: "·" },
    { text: "LinkedIn", href: contact.linkedin, external: true },
    { text: "·" },
    { text: "GitHub", href: contact.github, external: true },
  ];

  contactItems.forEach(({ text, href, external }) => {
    if (!href) {
      contactLine.appendChild(el("span", "", text));
    } else {
      const a = el("a", "hover:text-blue-600 transition-colors", text);
      a.href = href;
      if (external) a.target = "_blank";
      contactLine.appendChild(a);
    }
  });

  header.appendChild(contactLine);
  app.appendChild(header);
}

// --- About ---

function renderAbout(app) {
  const wrapper = el("div", "");
  wrapper.appendChild(sectionHeading("Om mig"));
  wrapper.appendChild(el("p", "text-gray-600 leading-relaxed", about));
  app.appendChild(section("om-mig", wrapper));
}

// --- Achievements ---

function renderAchievements(app) {
  const wrapper = el("div", "");
  wrapper.appendChild(sectionHeading("Prestationer & Certifieringar"));

  const grid = el("div", "grid sm:grid-cols-2 gap-4");
  achievements.forEach(({ icon, title, description }) => {
    const card = el("div", "bg-blue-50 border border-blue-100 rounded-xl p-5");
    card.appendChild(el("p", "font-semibold text-blue-700", `${icon} ${title}`));
    card.appendChild(el("p", "text-sm text-gray-600 mt-1", description));
    grid.appendChild(card);
  });

  wrapper.appendChild(grid);
  app.appendChild(section("prestationer", wrapper));
}

// --- Experience ---

function renderExperience(app) {
  const wrapper = el("div", "");
  wrapper.appendChild(sectionHeading("Arbetslivserfarenhet"));

  const timeline = el("div", "space-y-8");

  experience.forEach(({ role, company, period, bullets }, i) => {
    const row = el("div", "flex gap-4");

    const dot = el("div", "flex flex-col items-center");
    dot.appendChild(el("div", "w-3 h-3 rounded-full bg-blue-600 mt-1.5"));
    if (i < experience.length - 1) dot.appendChild(el("div", "w-px flex-1 bg-gray-200 mt-1"));
    row.appendChild(dot);

    const content = el("div", i < experience.length - 1 ? "pb-6" : "");
    const header = el("div", "flex flex-wrap justify-between items-start gap-2");
    const left = el("div", "");
    left.appendChild(el("h3", "font-semibold text-gray-900", role));
    left.appendChild(el("p", "text-blue-600 text-sm", company));
    header.appendChild(left);
    header.appendChild(el("span", "text-xs bg-gray-100 text-gray-500 rounded-full px-3 py-1", period));
    content.appendChild(header);

    const ul = el("ul", "mt-3 space-y-1 text-sm text-gray-600 list-disc list-inside");
    bullets.forEach(b => ul.appendChild(el("li", "", b)));
    content.appendChild(ul);

    row.appendChild(content);
    timeline.appendChild(row);
  });

  wrapper.appendChild(timeline);
  app.appendChild(section("erfarenhet", wrapper));
}

// --- Education ---

function renderEducation(app) {
  const wrapper = el("div", "");
  wrapper.appendChild(sectionHeading("Utbildning"));

  education.forEach(({ degree, school, period, areas }) => {
    const card = el("div", "bg-white border border-gray-200 rounded-xl p-6");
    const header = el("div", "flex flex-wrap justify-between items-start gap-2");
    const left = el("div", "");
    left.appendChild(el("h3", "font-semibold text-gray-900", degree));
    left.appendChild(el("p", "text-blue-600 text-sm", school));
    header.appendChild(left);
    header.appendChild(el("span", "text-xs bg-gray-100 text-gray-500 rounded-full px-3 py-1", period));
    card.appendChild(header);

    const grid = el("div", "mt-4 grid sm:grid-cols-2 gap-3 text-sm text-gray-600");
    areas.forEach(({ label, items }) => {
      grid.appendChild(el("div", "", `<span class="font-medium text-gray-800">${label}:</span> ${items}`));
    });
    card.appendChild(grid);
    wrapper.appendChild(card);
  });

  app.appendChild(section("utbildning", wrapper));
}

// --- Skills ---

function renderSkills(app) {
  const wrapper = el("div", "");
  wrapper.appendChild(sectionHeading("Tekniska kompetenser"));

  const stack = el("div", "space-y-4");
  skills.forEach(({ category, tags }) => {
    const group = el("div", "");
    group.appendChild(el("p", "text-xs font-semibold uppercase tracking-wider text-gray-400 mb-2", category));
    const pills = el("div", "flex flex-wrap gap-2");
    tags.forEach(tag => pills.appendChild(el("span", "px-3 py-1 bg-white border border-gray-200 rounded-full text-sm", tag)));
    group.appendChild(pills);
    stack.appendChild(group);
  });

  wrapper.appendChild(stack);
  app.appendChild(section("kompetenser", wrapper));
}

// --- Interests ---

function renderInterests(app) {
  const wrapper = el("div", "");
  wrapper.appendChild(sectionHeading("Intressen"));
  wrapper.appendChild(el("p", "text-gray-600 leading-relaxed", interests));
  app.appendChild(section("intressen", wrapper));
}

// --- Contact ---

function renderContact(app) {
  const wrapper = el("div", "");
  wrapper.appendChild(sectionHeading("Kontakt"));

  const grid = el("div", "grid sm:grid-cols-2 gap-4 text-sm");

  const cards = [
    { icon: "✉️", label: "E-post", value: contact.email, href: `mailto:${contact.email}` },
    { icon: "📱", label: "Telefon", value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, "")}` },
    { icon: "💼", label: "LinkedIn", value: "patrik-peterson-516058210/", href: contact.linkedin, external: true },
    { icon: "🐙", label: "GitHub", value: "patrikpeterson69", href: contact.github, external: true },
  ];

  cards.forEach(({ icon, label, value, href, external }) => {
    const a = el("a", "flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-4 hover:border-blue-400 hover:shadow-sm transition-all");
    a.href = href;
    if (external) a.target = "_blank";
    a.appendChild(el("span", "text-2xl", icon));
    const text = el("div", "");
    text.appendChild(el("p", "text-xs text-gray-400", label));
    text.appendChild(el("p", "font-medium text-gray-800", value));
    a.appendChild(text);
    grid.appendChild(a);
  });

  wrapper.appendChild(grid);
  app.appendChild(section("kontakt", wrapper));
}

// --- Footer ---

function renderFooter() {
  const footer = document.getElementById("footer");
  footer.className = "text-center text-xs text-gray-400 py-8";
  footer.textContent = `© ${new Date().getFullYear()} ${name}`;
}

// --- Init ---

function render() {
  const app = document.getElementById("app");
  renderNavbar();
  renderHero(app);
  renderAbout(app);
  renderAchievements(app);
  renderEducation(app);
  renderExperience(app);
  renderSkills(app);
  renderInterests(app);
  renderContact(app);
  renderFooter();
}

render();
