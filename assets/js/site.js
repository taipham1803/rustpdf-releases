// Set APP_STORE_ID once the app is live; until then the buttons read "Coming soon".
const APP_STORE_ID = "6847754931";

const families = {
  organize: { name: "Organize", c: "#2B6CD6" },
  optimize: { name: "Optimize", c: "#1F9D63" },
  to: { name: "Convert to PDF", c: "#E59A1A" },
  from: { name: "Convert from PDF", c: "#D8433A" },
  edit: { name: "Edit", c: "#6C5CE7" },
  security: { name: "Security", c: "#0B7A75" },
  ai: { name: "AI", c: "#FF6B57" },
};

const tools = [
  ["Mg", "Merge PDF", "organize"], ["Sp", "Split PDF", "organize"], ["Ex", "Extract pages", "organize"],
  ["Rm", "Remove pages", "organize"], ["Or", "Organize pages", "organize"], ["Ro", "Rotate PDF", "organize"],
  ["Cp", "Compress PDF", "optimize"], ["Oc", "OCR · searchable", "optimize"], ["Rp", "Repair PDF", "optimize"],
  ["Im", "Images to PDF", "to"], ["Wd", "Word to PDF", "to"], ["Xl", "Excel to PDF", "to"],
  ["Pp", "PowerPoint to PDF", "to"], ["Ht", "Web page to PDF", "to"],
  ["Jp", "PDF to JPG", "from"], ["Dx", "PDF to Word", "from"], ["Xs", "PDF to Excel", "from"],
  ["Pt", "PDF to PowerPoint", "from"], ["Tx", "PDF to Text / MD", "from"], ["Pa", "PDF to PDF/A", "from"],
  ["Ed", "Edit text", "edit"], ["An", "Annotate", "edit"], ["Pn", "Page numbers", "edit"],
  ["Wm", "Watermark", "edit"], ["Cr", "Crop PDF", "edit"], ["Ff", "Fill forms", "edit"],
  ["Sg", "Sign PDF", "security"], ["Pr", "Protect PDF", "security"], ["Ul", "Unlock PDF", "security"],
  ["Rd", "Redact", "security"], ["Cm", "Compare PDFs", "security"],
  ["Su", "Summarize", "ai"], ["Tr", "Translate", "ai"], ["Sr", "Smart rename", "ai"],
  ["Se", "Smart erase", "ai"], ["En", "AI Enhance", "ai"], ["Wf", "Workflows", "ai", true],
];

const table = document.getElementById("ptable");
if (table) {
  tools.forEach(([sym, name, fam, pro], i) => {
    const el = document.createElement("div");
    el.className = "el";
    el.style.setProperty("--c", families[fam].c);
    el.innerHTML = `<div class="num">${String(i + 1).padStart(2, "0")}</div><div class="sym">${sym}</div><div class="nm">${name}</div>${pro ? '<span class="pro">PRO</span>' : ""}`;
    table.appendChild(el);
  });
  const legend = document.getElementById("legend");
  Object.values(families).forEach((f) => {
    const s = document.createElement("span");
    s.style.setProperty("--c", f.c);
    s.textContent = f.name;
    legend.appendChild(s);
  });
}

document.querySelectorAll(".js-store").forEach((a) => {
  if (APP_STORE_ID) {
    a.href = `https://apps.apple.com/app/id${APP_STORE_ID}`;
  } else {
    a.href = "#download";
    const l = a.querySelector(".js-store-label");
    if (l) l.textContent = "Coming soon to the App Store";
  }
});

const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
document.getElementById("yr").textContent = new Date().getFullYear();
