document.addEventListener("DOMContentLoaded", () => {
  const documentGrid = document.querySelector("#document-grid");
  const technologyGrid = document.querySelector("#technology-grid");
  const technologies = [
    ["AI / ML", "Pattern recognition and intelligent interpretation.", "Proposed"],
    ["TinyML", "Edge processing for private, responsive offline operation.", "Proposed"],
    ["Flex sensors", "Capture finger and hand articulation in the smart glove.", "Proposed"],
    ["IMU", "Measure motion and orientation across hand gestures.", "Proposed"],
    ["Embedded systems", "Coordinate sensing, inference and wearable output.", "Proposed"],
    ["Speech recognition", "Convert spoken communication into readable text.", "Proposed"],
    ["Text-to-speech", "Make recognised signs audible through the wristband.", "Proposed"],
    ["Wireless communication", "Connect the glove and wristband components.", "Proposed"],
    ["Haptic feedback", "Use vibration alerts to notify the wearer.", "Proposed"]
  ];

  technologyGrid.innerHTML = technologies.map(([name, description, status], index) => `
    <article class="tech-card reveal">
      <span class="tech-index">0${index + 1}</span><span class="status">${status}</span>
      <h3>${name}</h3><p>${description}</p>
    </article>`).join("");

  documentGrid.innerHTML = window.brahmamDocuments.map((document) => {
    const available = Boolean(document.path);
    const actions = available
      ? `<a href="${document.path}" target="_blank" rel="noopener noreferrer">View document ↗</a><a class="download" href="${document.path}" download="${document.downloadName || ""}">Download PDF ↓</a>`
      : `<span class="unavailable">In preparation</span>`;
    return `<article class="document-card reveal"><div class="document-icon" aria-hidden="true">${document.icon}</div>
      <div class="document-content"><p class="card-kicker">${document.type}</p><h3>${document.title}</h3><p>${document.description}</p>
      <div class="document-actions">${actions}</div></div></article>`;
  }).join("");

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
});
