const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Hide any social link whose href was left as a placeholder ("#" or empty).
document.querySelectorAll(".links .link").forEach((link) => {
  const href = link.getAttribute("href") || "";
  if (href === "#" || href === "") link.style.display = "none";
});
