import React from "react";
import "./Projects.css";

const projectsData = [
    {
        title: "Eclipse (Cinema Ticket & F&B Ordering System)",
        date: "Nov 2025",
        tech: ["React.js", "Laravel", "MySQL"],
        description: [
        "Developed a full-stack web application for cinema ticket booking and food & beverage ordering.",
        "Built interactive interfaces for browsing movie schedules and booking tickets.",
        "Implemented RESTful APIs, database integration, and Role-Based Access Control (RBAC)."
        ],
        demo: "https://eclipsefe.candrawijaya.engineer/",
        github: "https://github.com/febbyvnr/Eclipse"
    },
    {
        title: "Feyora (E-Commerce Clothing Web Application)",
        date: "Nov 2025 - Dec 2025",
        tech: ["PHP", "JavaScript", "MySQL"],
        description: [
            "Developed a complete e-commerce web application using Native PHP and MySQL.",
            "Implemented product catalogs, shopping cart management, and checkout system.",
            "Built an admin dashboard with CRUD operations and transaction reporting."
        ],
        demo: "https://feyora.candrawijaya.engineer/",
        github: "https://github.com/febbyvnr/Feyora"
    },
    {
        title: "SunTrackers (Solar Monitoring Dashboard)",
        date: "Sep 2025 - Feb 2026",
        tech: ["React.js", "Firebase", "Groq", "JavaScript"],
        description: [
            "Developed the frontend of a real-time solar energy monitoring dashboard.",
            "Integrated APIs for authentication and analytics data flow.",
            "Implemented responsive UI with real-time data visualization."
        ],
        demo: "https://sun-trackers-ej1p.vercel.app/",
        github: "https://github.com/febbyvnr/YDCT_36_SunTrackers"
    },
    {
        title: "Planora (Static Task Management Web App)",
        date: "Feb 2026",
        tech: ["React.js"],
        description: [
            "Built a responsive task management web application.",
            "Implemented add, edit, and completion tracking features.",
            "Deployed using Vercel for global accessibility."
        ],
        demo: "https://useplanora.vercel.app/",
        github: "https://github.com/febbyvnr/planora"
    },
    {
        title: "Hikari (Restaurant POS System)",
        date: "May 2025 - Jun 2025",
        tech: ["Java", "MySQL"],
        description: [
            "Developed a desktop-based POS system for restaurant operations.",
            "Applied Object-Oriented Programming (OOP) principles using Java.",
            "Integrated MySQL database for order management and transaction storage."
        ],
        github: "https://github.com/febbyvnr/Hikari"
    },
    {
        title: "Go.in (Hotel Booking Mobile App)",
        date: "Mar 2026 - Present",
        tech: ["Flutter", "Firebase", "Supabase", "Dart"],
        description: [
            "Developing a cross-platform hotel booking mobile application.",
            "Designing UI for property search, filtering, and booking workflows.",
            "Integrating Firebase authentication and backend services."
        ]
    }
    ];

    const Projects = () => {
    return (
        <section className="projects-section">
            <div className="projects-container">
                <div className="projects-header">
                    <h2>PROJECTS</h2>
                    <p>Selected works and development projects.</p>
                </div>
                <div className="projects-grid">
                    {projectsData.map((project, index) => (
                        <div className="project-card" key={index}>
                            <div className="project-top">
                                <h3>{project.title}</h3>
                                <span className="project-date">{project.date}</span>
                            </div>
                            <div className="tech-stack">
                                {project.tech.map((tech, i) => (
                                <span className="tech-pill" key={i}>{tech}</span>
                                ))}
                            </div>
                            <ul className="project-desc">
                                {project.description.map((desc, i) => (
                                <li key={i}>{desc}</li>
                                ))}
                            </ul>
                            <div className="project-links">
                                {project.github && (
                                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                                        <i className="bi bi-github"></i> Code
                                    </a>
                                )}
                                {project.demo && (
                                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                                        <i className="bi bi-box-arrow-up-right"></i> Live
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Projects;