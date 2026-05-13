// frontend/src/App.js - NO IMAGES version
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaGithub, FaExternalLinkAlt, FaCode, FaEnvelope, FaPhone, FaMapMarker } from 'react-icons/fa';
import './App.css';

function App() {
  const [projects, setProjects] = useState([]);
  const [newProject, setNewProject] = useState({
    title: '',
    description: '',
    technologies: '',
    githubLink: '',
    liveLink: ''
  });
  const [showForm, setShowForm] = useState(false);

  const API_URL = 'http://localhost:5000/api';

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const response = await axios.get(`${API_URL}/projects`);
      setProjects(response.data);
    } catch (error) {
      console.error('Error fetching projects:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const techArray = newProject.technologies.split(',').map(tech => tech.trim());
    
    try {
      await axios.post(`${API_URL}/projects`, {
        ...newProject,
        technologies: techArray
      });
      fetchProjects();
      setNewProject({
        title: '',
        description: '',
        technologies: '',
        githubLink: '',
        liveLink: ''
      });
      setShowForm(false);
      alert('✅ Project added successfully!');
    } catch (error) {
      console.error('Error adding project:', error);
      alert('❌ Error adding project');
    }
  };

  const deleteProject = async (id) => {
    if (window.confirm('Delete this project?')) {
      try {
        await axios.delete(`${API_URL}/projects/${id}`);
        fetchProjects();
        alert('✅ Project deleted');
      } catch (error) {
        console.error('Error deleting project:', error);
      }
    }
  };

  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="logo">Bradeepika's Portfolio</h1>
          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1 className="animated-text">Hi, I'm <span className="highlight">Bradeepika</span></h1>
          <h2>Full Stack Developer</h2>
          <p>Building amazing web experiences with modern technologies</p>
          <div className="hero-buttons">
            <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
              <FaCode /> {showForm ? 'Close Form' : 'Add Project'}
            </button>
            <a href="#projects" className="btn-secondary">View Work</a>
          </div>
        </div>
      </section>

      {/* Add Project Form */}
      {showForm && (
        <section className="add-project">
          <div className="container">
            <h2>Add New Project</h2>
            <form onSubmit={handleSubmit} className="project-form">
              <input
                type="text"
                placeholder="Project Title"
                value={newProject.title}
                onChange={(e) => setNewProject({...newProject, title: e.target.value})}
                required
              />
              <textarea
                placeholder="Description"
                value={newProject.description}
                onChange={(e) => setNewProject({...newProject, description: e.target.value})}
                required
              />
              <input
                type="text"
                placeholder="Technologies (comma separated: React, Node.js, MongoDB)"
                value={newProject.technologies}
                onChange={(e) => setNewProject({...newProject, technologies: e.target.value})}
                required
              />
              <input
                type="url"
                placeholder="GitHub Link"
                value={newProject.githubLink}
                onChange={(e) => setNewProject({...newProject, githubLink: e.target.value})}
              />
              <input
                type="url"
                placeholder="Live Demo Link"
                value={newProject.liveLink}
                onChange={(e) => setNewProject({...newProject, liveLink: e.target.value})}
              />
              <button type="submit" className="btn-submit">➕ Add Project</button>
            </form>
          </div>
        </section>
      )}

      {/* Projects Section - NO IMAGES */}
      <section id="projects" className="projects">
        <div className="container">
          <h2 className="section-title">My Projects</h2>
          <div className="projects-grid">
            {projects.length === 0 ? (
              <p className="no-projects">No projects yet. Click "Add Project" to get started!</p>
            ) : (
              projects.map((project) => (
                <div key={project._id} className="project-card">
                  <div className="project-content">
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <div className="tech-stack">
                      {project.technologies.map((tech, index) => (
                        <span key={index} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      {project.githubLink && (
                        <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                          <FaGithub /> Code
                        </a>
                      )}
                      {project.liveLink && (
                        <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                          <FaExternalLinkAlt /> Live
                        </a>
                      )}
                      <button onClick={() => deleteProject(project._id)} className="delete-btn">
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <div className="container">
          <h2 className="section-title">Get In Touch</h2>
          <div className="contact-info">
            <div className="contact-card">
              <FaEnvelope className="contact-icon" />
              <h3>Email</h3>
              <p>bradeepika22@gmail.com</p>
            </div>
            <div className="contact-card">
              <FaPhone className="contact-icon" />
              <h3>Phone</h3>
              <p>9363759935</p>
            </div>
            <div className="contact-card">
              <FaMapMarker className="contact-icon" />
              <h3>Location</h3>
              <p>Coimbatore, India</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>&copy; 2026 Bradeepika. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;