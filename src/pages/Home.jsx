import React, { useState } from "react";
import { Link } from "react-router-dom";
import profile from "../assets/profile-photo.JPG";
import project1 from "../assets/project1.png";
import project2 from "../assets/project2.png";
import resume from "../assets/Febian Nurwanto_CV_LoR.pdf";

export default function Home(){
    const [viewer, setViewer] = useState(null);
    return(
        <>
            <section className="hero container">
                <div className="hero-left">
                    <p className="hire">AVAILABLE FOR HIRE</p>
                    <h1>
                        FEBIAN NURWANTO <br/>
                        <span className="gradient-text">Informatics Student</span>
                    </h1>
                    <p className="hero-desc">
                        6th-semester Informatics student (GPA: 3.87/4.00) with experience in building modern web
                        applications using React and Laravel. Skilled in developing responsive user interfaces, integrating
                        RESTful APIs, and building full-stack systems such as e-commerce platforms, dashboard
                        applications, and transaction-processing systems. Experienced in international collaboration
                        through projects with Sustainable Living Lab (SL2) & Meta. Seeking a Full-stack Developer
                        Intern position to contribute to scalable and impactful web solutions
                    </p>
                    <div className="hero-buttons">
                        <Link to="/about" className="btn-primary">
                            GET IN TOUCH
                            <i className="bi bi-send"></i>
                        </Link>
                        <button 
                            className="btn-outline"
                            onClick={() => setViewer(resume)}
                        >
                            VIEW RESUME
                            <i className="bi bi-download"></i>
                        </button>
                    </div>
                </div>
                <div className="hero-right">
                    <img src={profile} className="profile-img"/>
                    <div className="profile-text">
                        “Future full-stack developer bridging engineering logic
                        with visual creativity.”
                    </div>
                </div>
            </section>
            <section className="tech container">
                <p className="selected">// TECHNICAL ARCHETYPE</p>
                <h2 className="tech-title">CRAFTING THE STACK</h2>
                <div className="tech-grid">
                    <div className="tech-card">
                        <div className="tech-icon">
                            <i className="bi bi-window"></i>
                        </div>
                        <h3>FRONTEND</h3>
                        <div className="tech-pills">
                            <span>React.js</span>
                            <span>HTML</span>
                            <span>CSS</span>
                            <span>JavaScript</span>
                            <span>Bootstrap</span>
                            <span>Tailwind CSS</span>
                        </div>
                        <p>
                            Building responsive and interactive user interfaces
                            with modern frontend technologies and component-driven design.
                        </p>
                    </div>
                    <div className="tech-card">
                        <div className="tech-icon backend">
                            <i className="bi bi-server"></i>
                        </div>
                        <h3>BACKEND</h3>
                        <div className="tech-pills">
                            <span>Laravel</span>
                            <span>PHP</span>
                        </div>
                        <p>
                            Developing scalable APIs and server-side logic
                            to power dynamic web applications.
                        </p>
                    </div>
                    <div className="tech-card">
                        <div className="tech-icon database">
                            <i className="bi bi-database"></i>
                        </div>
                        <h3>DATABASE</h3>
                        <div className="tech-pills">
                            <span>MySQL</span>
                            <span>PostgreSQL</span>
                            <span>MongoDB</span>
                        </div>
                        <p>
                            Designing efficient data models and managing
                            structured and NoSQL databases.
                        </p>
                    </div>
                    <div className="tech-card">
                        <div className="tech-icon tools">
                            <i className="bi bi-terminal"></i>
                        </div>
                        <h3>TOOLS</h3>
                        <div className="tech-pills">
                            <span>Git</span>
                            <span>GitHub</span>
                            <span>GitLab</span>
                            <span>Vercel</span>
                            <span>Figma</span>
                            <span>Postman</span>
                            <span>VS Code</span>
                        </div>
                        <p>
                            Enhancing development workflow through version control,
                            deployment platforms, and collaborative tools.
                        </p>
                    </div>
                </div>
            </section>
            <section className="projects container">
                <p className="selected">// SELECTED_WORKS</p>
                <div className="projects-header">
                    <h2 className="project-title">PROJECTS</h2>
                    <Link to="/projects" className="explore">
                        EXPLORE_ALL_PROJECTS
                        <i className="bi bi-arrow-right"></i>
                    </Link>
                </div>
                <div className="project-grid">
                    <div className="project-card">
                        <div className="project-img">
                            <img src={project1}/>
                            <a href="https://eclipsefe.candrawijaya.engineer/" target="_blank">
                                <i className="bi bi-box-arrow-up-right"></i>
                            </a>
                        </div>
                        <h3>Éclipse</h3>
                        <p>Cinema ticket booking and food & beverage ordering using React.js and Laravel</p>
                    </div>
                    <div className="project-card">
                        <div className="project-img">
                            <img src={project2} />
                            <a href="https://feyora.candrawijaya.engineer/" target="_blank">
                                <i className="bi bi-box-arrow-up-right"></i>
                            </a>
                        </div>
                        <h3>Fèyora</h3>
                        <p>E-commerce web application with Native PHP and MySQL managing online clothing purchases</p>
                    </div>
                </div>
            </section>
            {viewer && (
                <div className="media-viewer" onClick={() => setViewer(null)}>
                    <div className="viewer-content" onClick={(e) => e.stopPropagation()}>
                        <iframe src={viewer} title="resume"></iframe>
                        <button 
                            className="close-btn"
                            onClick={() => setViewer(null)}
                        >
                            <i className="bi bi-x-lg"></i>
                        </button>
                    </div>
                </div>
            )}
        </>
    )
}