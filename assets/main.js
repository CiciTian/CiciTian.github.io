(function () {
  const data = window.RESUME_DATA;

  const escapeHtml = (value) =>
    String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

  const setText = (selector, value) => {
    document.querySelectorAll(selector).forEach((node) => {
      node.textContent = value;
    });
  };

  document.title = `${data.name} | Personal Website`;
  document.querySelector('meta[name="description"]').setAttribute("content", data.summary);

  Object.entries(data).forEach(([key, value]) => {
    if (typeof value === "string") {
      setText(`[data-field="${key}"]`, value);
    }
  });

  document.getElementById("statGrid").innerHTML = data.stats
    .map(
      (stat) => `
        <article class="stat-card">
          <strong>${escapeHtml(stat.value)}</strong>
          <span>${escapeHtml(stat.label)}</span>
        </article>
      `
    )
    .join("");

  document.getElementById("focusTags").innerHTML = data.focusTags
    .map((tag) => `<span>${escapeHtml(tag)}</span>`)
    .join("");

  document.getElementById("contactGrid").innerHTML = data.contacts
    .map(
      (contact) => `
        <a class="contact-card" href="${contact.href}" target="_blank" rel="noreferrer">
          <span>${escapeHtml(contact.label)}</span>
          <strong>${escapeHtml(contact.value)}</strong>
        </a>
      `
    )
    .join("");

  document.getElementById("experienceList").innerHTML = data.experience
    .map(
      (item) => `
        <article class="timeline-item">
          <div class="timeline-date">${escapeHtml(item.period)}</div>
          <div class="timeline-content">
            <p>${escapeHtml(item.org)}</p>
            <h3>${escapeHtml(item.role)}</h3>
            <ul>${item.details.map((detail) => `<li>${escapeHtml(detail)}</li>`).join("")}</ul>
          </div>
        </article>
      `
    )
    .join("");

  document.getElementById("projectList").innerHTML = data.projects
    .map(
      (project) => `
        <article class="outcome-card">
          <span>${escapeHtml(project.type)}</span>
          <h3>${escapeHtml(project.name)}</h3>
          <p>${escapeHtml(project.description)}</p>
        </article>
      `
    )
    .join("");

  document.getElementById("publicationList").innerHTML = `
    <h3>Publications</h3>
    <ol>${data.publications.map((paper) => `<li>${escapeHtml(paper)}</li>`).join("")}</ol>
  `;

  document.getElementById("educationList").innerHTML = data.education
    .map(
      (item) => `
        <article class="education-card">
          <span>${escapeHtml(item.period)}</span>
          <h3>${escapeHtml(item.school)}</h3>
          <p>${escapeHtml(item.degree)}</p>
        </article>
      `
    )
    .join("");

  document.getElementById("skillList").innerHTML = data.skills
    .map(
      (skillGroup) => `
        <article class="skill-group">
          <h3>${escapeHtml(skillGroup.group)}</h3>
          <div>${skillGroup.items.map((item) => `<span>${escapeHtml(item)}</span>`).join("")}</div>
        </article>
      `
    )
    .join("");

  document.getElementById("year").textContent = new Date().getFullYear();
})();
