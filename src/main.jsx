import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
let currentProjectId = null;
<script type="module" src="/src/main.js"></script>
// Load projects from backend
async function loadProjects() {
  try {
    const res = await fetch("http://localhost:5000/api/projects");
    const projects = await res.json();
    const container = document.getElementById("projectsContainer");
    container.innerHTML = "";

    projects.forEach(project => {
      container.innerHTML += `
        <div class="bg-gray-100 p-6 rounded-lg shadow">
          <h3 class="text-xl font-bold">${project.title}</h3>
          <p class="mt-2">${project.description}</p>
          <p class="text-sm text-gray-600 mt-2">${project.tech}</p>
          <button 
            onclick="openModal('${project._id}', '${project.title}', '${project.description}', '${project.tech}')"
            class="mt-4 bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
          >
            Edit
          </button>
        </div>
      `;
    });
  } catch (err) {
    console.error("Error loading projects:", err);
  }
}

// Open edit modal with pre-filled values
function openModal(id, title, desc, tech) {
  currentProjectId = id;
  document.getElementById("editTitle").value = title;
  document.getElementById("editDesc").value = desc;
  document.getElementById("editTech").value = tech;
  document.getElementById("editModal").classList.remove("hidden");
}

// Close modal
function closeModal() {
  document.getElementById("editModal").classList.add("hidden");
}

// Send updated project to backend
async function updateProject() {
  const title = document.getElementById("editTitle").value;
  const description = document.getElementById("editDesc").value;
  const tech = document.getElementById("editTech").value;

  try {
    await fetch(`/api/projects/${currentProjectId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, description, tech })
    });

    closeModal();
    loadProjects(); // refresh UI
  } catch (err) {
    console.error("Error updating project:", err);
  }
}

// Initial load
loadProjects();