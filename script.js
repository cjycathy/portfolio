// All case studies live in this page so shared links also work over file://.
const collection = document.querySelector("#collection");
const slug = new URLSearchParams(location.search).get("project");
const current = Array.from(document.querySelectorAll(".case-study"))
  .find(study => study.id === slug);

if (current) {
  collection.hidden = true;
  current.hidden = false;
  document.title = current.querySelector("h1").textContent + " — Joyce";
  document.querySelector('meta[name="description"]').content =
    current.querySelector(".project-story > p:not(.role)").textContent;
}
