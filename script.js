// All case studies live in this page so shared links also work over file://.
const collection = document.querySelector("#collection");
const slug = new URLSearchParams(location.search).get("project");
const current = Array.from(document.querySelectorAll(".case-study"))
  .find(study => study.id === slug);

if (current) {
  collection.hidden = true;
  current.hidden = false;
  document.title = current.querySelector("h1").textContent + " — Jinyi";
  document.querySelector('meta[name="description"]').content =
    current.querySelector(".project-story > p:not(.role)").textContent;
}

if (collection && !current) {
  const links = [...collection.querySelectorAll(".project-filter a")];
  const category = new URLSearchParams(location.search).get("category");
  const selected = links.find(link => new URL(link.href).searchParams.get("category") === category) || links[0];
  selected.setAttribute("aria-current", "page");
  if (selected !== links[0]) {
    collection.dataset.category = category;
    document.title = selected.textContent + " — Projects — Jinyi";
    for (const section of collection.querySelectorAll("section")) {
      section.hidden = section.id !== category;
    }
  }
}
