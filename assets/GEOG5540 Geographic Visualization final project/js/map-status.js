window.addEventListener("load", () => {
  const status = document.getElementById("map-status");
  if (document.querySelector(".polygons, .regions")) status.remove();
  else status.firstChild.textContent = "Interactive map unavailable. Check your internet connection or ";
});
