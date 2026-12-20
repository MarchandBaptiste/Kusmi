import { init3DScene } from "./scene3d.js";

const SITE_ROOT = new URL("../../", import.meta.url);
function resolveRootPaths(root) {
  root.querySelectorAll("[href], [src]").forEach((el) => {
    ["href", "src"].forEach((attr) => {
      const value = el.getAttribute(attr);
      if (value && value.startsWith("/") && !value.startsWith("//")) {
        el.setAttribute(attr, new URL(value.slice(1), SITE_ROOT).href);
      }
    });
  });
}

async function loadInclude(id, path) {
  const el = document.getElementById(id);
  if (!el) return;

  const res = await fetch(path);
  if (!res.ok) {
    console.error(`Include introuvable : ${path} (${res.status})`);
    return;
  }
  el.innerHTML = await res.text();
  resolveRootPaths(el);
}
init3DScene();

await Promise.all([
  loadInclude(
    "header-include",
    new URL("../includes/header.html", import.meta.url).href,
  ),
  loadInclude(
    "footer-include",
    new URL("../includes/footer.html", import.meta.url).href,
  ),
]);

document.addEventListener("DOMContentLoaded", () => {
  console.log("Site prêt");
});
