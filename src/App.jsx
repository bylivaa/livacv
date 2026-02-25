import { useState, useEffect } from "react";

function App() {
  const [projects, setProjects] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddMode, setIsAddMode] = useState(false);
  const [currentProject, setCurrentProject] = useState({
    _id: "",
    title: "",
    description: "",
    tech: ""
  });

  // Fetch projects from backend
  const loadProjects = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/projects");
      const data = await res.json();
      setProjects(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  // Open modal for edit
  const openModal = (project) => {
    setCurrentProject(project);
    setIsAddMode(false);
    setIsModalOpen(true);
  };

  // Open modal for add
  const openAddModal = () => {
    setCurrentProject({ title: "", description: "", tech: "" });
    setIsAddMode(true);
    setIsModalOpen(true);
  };

  const closeModal = () => setIsModalOpen(false);

  // Update project
  const updateProject = async () => {
    try {
      await fetch(`http://localhost:5000/api/projects/${currentProject._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(currentProject),
      });
      setIsModalOpen(false);
      loadProjects();
    } catch (err) {
      console.error(err);
    }
  };

  // Add project
  const addProject = async () => {
    try {
      await fetch("http://localhost:5000/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(currentProject),
      });
      setIsModalOpen(false);
      loadProjects();
    } catch (err) {
      console.error(err);
    }
  };

  // Delete project
  const deleteProject = async (id) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    try {
      await fetch(`http://localhost:5000/api/projects/${id}`, { method: "DELETE" });
      loadProjects();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-xl overflow-hidden">
        {/* Profile Section */}
        <div className="flex items-center gap-6 bg-gray-200 text-white p-8">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiEYrEjjr-0gfP3LDBhYBpgI1PQgaLWO9m3w&s"
            alt="Profile"
            className="w-32 h-32 rounded-full object-cover border-4 border-white"
          />
          <div>
            <h1 className="text-3xl font-bold text-black">Liva Prajapati</h1>
            <p className="text-black">Frontend Developer</p>
            <p className="mt-2 text-sm text-black">
              📍 Bhaktapur, Nepal <br />
              📧 prajapatiliva2@gmail.com <br />
              📞 +977-9849791529
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-8 space-y-8">
          <section>
            <h2 className="text-xl font-semibold border-b-2 border-gray-300 pb-2">
              Education
            </h2>
            <div className="mt-4">
              <h3 className="font-bold">Bachelor in Information Management</h3>
              <p className="text-gray-600">Orchid International College, 2024 - till now</p>
              <p className="text-sm text-gray-500">
                Relevant coursework: Data Structures, Web Development, DBMS
              </p>
            </div>
          </section>
          <section>
            <h2 className="text-xl font-semibold border-b-2 border-gray-300 pb-2">
              Skills
            </h2>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-3">
              <span className="bg-gray-200 px-3 py-1 rounded-lg text-sm">
                HTML
              </span>
              <span className="bg-gray-200 px-3 py-1 rounded-lg text-sm">
                CSS
              </span>
              <span className="bg-gray-200 px-3 py-1 rounded-lg text-sm">
                JavaScript
              </span>
              <span className="bg-gray-200 px-3 py-1 rounded-lg text-sm">
                React
              </span>
              <span className="bg-gray-200 px-3 py-1 rounded-lg text-sm">
                TailwindCSS
              </span>
              <span className="bg-gray-200 px-3 py-1 rounded-lg text-sm">
                Git
              </span>
            </div>
          </section>
          <section>
            
            <div className="mt-4">
              <h1 className="text-xl font-semibold border-b-2 border-gray-300 pb-2">Trainings</h1>
              <p className="text-gray-600">Digital Marketing</p>
              <ul className="list-disc list-inside text-sm text-gray-500 mt-2">
                <li>Social media management</li>
                <li>Website performance</li>
                <li>SEO</li>
              </ul>
            </div>
            <div className="mt-4">
          
              <p className="text-gray-600">Mern Stack</p>
              <ul className="list-disc list-inside text-sm text-gray-500 mt-2">
                <li>Frontend development- React</li>
                <li>Backend development- Node.js, Express</li>
                <li>Database management- MongoDB</li>
              </ul>
            </div>
          </section>



          {/* Projects Section */}
          <section>
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold border-b-2 border-gray-300 pb-2">
                Projects
              </h2>
              <button
                onClick={openAddModal}
                className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
              >
                + Add Project
              </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {projects.length === 0 && <p className="text-gray-500">No projects found</p>}
              {projects.map((project) => (
                <div key={project._id} className="bg-gray-100 p-6 rounded-lg shadow">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <p className="mt-2">{project.description}</p>
                  <p className="text-sm text-gray-600 mt-2">{project.tech}</p>
                  <div className="mt-4 flex gap-2">
                    <button
                      onClick={() => openModal(project)}
                      className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteProject(project._id)}
                      className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Modal */}
            {isModalOpen && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white p-6 rounded-lg w-full max-w-md">
                  <h3 className="text-xl font-bold mb-4">
                    {isAddMode ? "Add Project" : "Edit Project"}
                  </h3>

                  <input
                    className="w-full border p-2 mb-3 rounded"
                    placeholder="Project Title"
                    value={currentProject.title}
                    onChange={(e) =>
                      setCurrentProject({ ...currentProject, title: e.target.value })
                    }
                  />
                  <textarea
                    className="w-full border p-2 mb-3 rounded"
                    placeholder="Description"
                    value={currentProject.description}
                    onChange={(e) =>
                      setCurrentProject({ ...currentProject, description: e.target.value })
                    }
                  />
                  <input
                    className="w-full border p-2 mb-3 rounded"
                    placeholder="Tech Stack"
                    value={currentProject.tech}
                    onChange={(e) =>
                      setCurrentProject({ ...currentProject, tech: e.target.value })
                    }
                  />

                  <div className="flex justify-end gap-3">
                    <button
                      onClick={closeModal}
                      className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={isAddMode ? addProject : updateProject}
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      {isAddMode ? "Add" : "Save"}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}

export default App;