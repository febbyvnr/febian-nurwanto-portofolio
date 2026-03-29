import React from "react";
import "./About.css";

function About() {
    return (
        <section className="about-section">
            <div className="container">
                <div className="about-header">
                    <h1>ABOUT ME</h1>
                    <p>
                        I'm a software developer passionate about building 
                        scalable web applications and solving real-world problems 
                        through technology.
                    </p>
                </div>
                <div className="about-grid">
                    <div className="about-info">
                        <div className="about-item">
                            <h4>Name</h4>
                            <p>Febian Nurwanto</p>
                        </div>
                        <div className="about-item">
                            <h4>Location</h4>
                            <p>Bantul, DIY, Indonesia</p>
                        </div>
                        <div className="about-item">
                            <h4>Focus</h4>
                            <p>
                                Full-Stack Web Development, Software Development,
                                and Web Application Development
                            </p>
                        </div>
                        <div className="about-item">
                            <h4>Education</h4>
                            <p>
                                Bachelor of Informatics, 6th semester,
                                University of Atma Jaya Yogyakarta
                            </p>
                            <p>
                                GPA : 3.87/4.00
                            </p>
                        </div>
                        <div className="about-item">
                            <h4>Social</h4>
                            <div className="socials">
                                <a href="https://github.com/febbyvnr"><i className="bi bi-github"></i></a>
                                <a href="https://www.linkedin.com/in/febiannurwanto"><i className="bi bi-linkedin"></i></a>
                                <a href="https://wa.me/6282326305293" target="_blank" rel="noopener noreferrer"><i className="bi bi-whatsapp"></i></a>
                                <a href="https://www.instagram.com/febbyvnrw/"><i className="bi bi-instagram"></i></a>
                                <a href="mailto:febbyvenera@gmail.com?subject=Portfolio Inquiry&body=Hello Febian, I saw your portfolio..."><i className="bi bi-envelope"></i></a>
                            </div>
                        </div>
                    </div>
                    <div className="about-description">
                        <h3>Summary</h3>
                        <p>
                            I am a 6th semester Informatics student at Universitas Atma Jaya
                            Yogyakarta with strong interests in full-stack development, and building practical digital solutions.
                        </p>
                        <p>
                            I enjoy developing full-stack web applications and building
                            interactive systems that improve user experience and efficiency.
                            I also enjoy collaborating with teams to deliver impactful digital solutions.
                            My experience includes building full-stack web systems,
                            real-time dashboards, and mobile applications using modern
                            technologies such as React, Laravel, Firebase, and Flutter.
                        </p>
                        <p>
                            Besides building projects, I actively contribute to programming
                            communities by mentoring junior students and participating
                            in collaborative development projects.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;