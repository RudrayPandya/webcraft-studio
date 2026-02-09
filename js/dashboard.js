function loadProjects() {
  let container = document.getElementById("projectList");
  if(!container) return;

  projects.forEach(p => {
    container.innerHTML += `
      <div class="card mb-3">
        <h5>${p.name}</h5>
        <span class="badge-status badge-active">${p.status}</span>
        <div class="progress mt-2">
          <div class="progress-bar" style="width:${p.progress}%"></div>
        </div>
      </div>
    `;
  });
}
