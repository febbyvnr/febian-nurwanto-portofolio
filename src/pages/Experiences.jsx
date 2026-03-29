import React, {useState} from "react";
import "./Experiences.css";
import sl2Logo from "../assets/sl2.jpg";
import metaLogo from "../assets/metaLogo.png";
import uajyLogo from "../assets/uajyLogo.png";
import kspLogo from "../assets/kspLogo.png";
import bebrasLogo from "../assets/bebrasLogo.png";
import bebras1 from "../assets/Febian Nurwanto_Bebras Field Assistant_1.jpeg";
import bebras2 from "../assets/Febian Nurwanto_Bebras Field Assistant_2.jpeg";
import bebras from "../assets/Febian Nurwanto_Bebras Field Assistant.pdf";
import pnc1 from "../assets/pnc1.JPG";
import pnc2 from "../assets/pnc2.JPG";
import pnc from "../assets/Febian Nurwanto_PNC Tim Soal.pdf";
import asdos1 from "../assets/asdos.jpg";
import asdos from "../assets/K-2025-1290-IV.4 SK Asisten Semester Gasal Tahun Akademik 2025-2026 .pdf";
import sl21 from "../assets/sl21.jpg";
import sl2lor from "../assets/Letter of Recommendation - Febian Nurwanto.pdf";
import java from "../assets/Febian Nurwanto_KSP JAVA.pdf";
import fieldtrip1 from "../assets/fieldtrip1.JPG";
import fieldtrip2 from "../assets/fieldtrip2.jpeg";
import fieldtrip from "../assets/Febian Nurwanto_KSP Field Trip.pdf";
import tentor1 from "../assets/tentor1.jpeg";

const experiencesData = [
    {
        org: "Sustainable Living Lab (SL2) with Meta",
        logo: sl2Logo,
        logo2: metaLogo, 
        role: "Full-stack Developer (International Collaborative Project)",
        description: [
            "Led the frontend development of a real-time 'Solar Dashboard' in a cross-border team collaboration.",
            "Collaborated with backend engineers to integrate APIs and optimize data flow for user authentication, dashboard analytics, and real-time updates.",
            "Delivered a scalable and responsive web application."
        ],
        tech: ["React.js", "JavaScript", "MongoDB", "Firebase", "Groq"],
        media: [
            { type:"image", src: sl21 },
            { type:"pdf", src: sl2lor }
        ],
        links: [
            { icon: "bi-github", label: "View Source Code", url: "https://github.com/example/solardashboard" },
            { icon: "bi-box-arrow-up-right", label: "Live Demo", url: "https://sun-trackers-ej1p.vercel.app/" }
        ]
    },
    {
        org: "University of Atma Jaya Yogyakarta",
        logo: uajyLogo,
        role: "Assistant Lecturer (Data Structures in C)",
        description: [
            "Mentored and evaluated junior students in the Data Structures course, focusing on C programming.",
            "Led the 'Multi List' module, ensuring students grasped complex pointer and memory management concepts.",
            "Reviewed and graded final programming projects, providing feedback to improve code efficiency, logic structure, and debugging practices."
        ],
        tech: ["C Programming", "Data Structures"],
        media: [
            { type:"image", src: asdos1 },
            { type:"pdf", src: asdos }
        ],
        links: []
    },
    {
        org: "Kelompok Studi Pemrograman University of Atma Jaya Yogyakarta",
        logo: kspLogo,
        logo2: uajyLogo,
        role: "Problem Setter of Programming in Contest 2025",
        description: [
            "Collaborated with the core problem-setting team to design competitive programming challenges.",
            'Developed "Challenge 1", specifically testing participants on advanced procedural programming logic and edge-case handling.'
        ],
        tech: ["C Programming"],
        media: [
            { type:"image", src: pnc2 },
            { type:"image", src: pnc1 },
            { type:"pdf", src: pnc }
        ],
        links: []
    },
    {
        org: "Kelompok Studi Pemrograman University of Atma Jaya Yogyakarta",
        logo: kspLogo,
        logo2: uajyLogo,
        role: "Student Mentor (C Programming Language)",
        description: [
            "Guided junior students in mastering C programming fundamentals through intensive, hands-on mentoring sessions.",
            'Developed comprehensive learning modules and practice problem sets to strengthen students` logical thinking and debugging skills.'
        ],
        tech: ["C Programming"],
        media: [
            { type:"image", src: tentor1 },
            { type:"pdf", src: pnc }
        ],
        links: []
    },
    {
        org: "Kelompok Studi Pemrograman University of Atma Jaya Yogyakarta",
        logo: kspLogo,
        logo2: uajyLogo,
        role: "Member, Event Division, KSP Field Trip 2024",
        description: [
            "Contributed to the planning and execution of the KSP Field Trip 2024 as part of the Event Division.",
            "Coordinated event logistics and schedules to ensure smooth activities for all participants.",
            "Collaborated with team members to manage participant engagement and on-site event operations."
        ],
        tech: ["Event Organization"],
        media: [
            { type:"image", src: fieldtrip1 },
            { type:"image", src: fieldtrip2 },
            { type:"pdf", src: fieldtrip }
        ],
        links: []
    },
    {
        org: "Kelompok Studi Pemrograman University of Atma Jaya Yogyakarta",
        logo: kspLogo,
        logo2: uajyLogo,
        role: "Member, Kelompok Studi Pemrograman Java",
        description: [
            "Deepened expertise in OOP Concepts (Classes, Inheritance, Polymorphism, Object Persistence). "
        ],
        tech: ["Java"],
        media: [
            { type:"pdf", src: java }
        ],
        links: []
    },
    {
        org: "Kelompok Studi Pemrograman University of Atma Jaya Yogyakarta",
        logo: kspLogo,
        logo2: uajyLogo,
        role: "Member, Kelompok Studi Pemrograman C",
        description: [
            "Mastered foundational programming logic and memory concepts. "
        ],
        tech: ["C Programming"],
        links: []
    },
    {
        org: "Bebras Biro University of Atma Jaya Yogyakarta",
        logo: bebrasLogo,
        logo2: uajyLogo,
        role: "Volunteer Field Teaching Assistant, Bebras Computational Thinking Program",
        description: [
            "Facilitated Computational Thinking training for elementary students, guiding them through logic and pattern recognition exercise."
        ],
        tech: ["Computational Thinking"],
        media: [
            { type:"image", src: bebras1 },
            { type:"image", src: bebras2 },
            { type:"pdf", src: bebras }
        ],
        links: []
    }
];

const Experiences = () => {
    const [viewer,setViewer] = useState(null);
    return (
        <section className="experience-section">
            <div className="container">
                <div className="section-header">
                <h2>EXPERIENCES</h2>
                <p>A chronological journey of collaborative and leadership experiences.</p>
                </div>
                <div className="timeline">
                    {experiencesData.map((exp, idx) => (
                        <div className="timeline-item" key={idx}>
                            <div className="timeline-left">
                                {exp.org}
                            </div>
                            <div className="timeline-center">
                                <div className="timeline-dot"></div>
                            </div>
                            <div className="timeline-right">
                                <h3>{exp.role}</h3>
                                <ul>
                                    {exp.description.map((desc, i) => (
                                        <li key={i}>{desc}</li>
                                    ))}
                                </ul>
                                <div className="tech-stack">
                                    {exp.tech.map((tech, i) => (
                                        <span className="tech-pill" key={i}>{tech}</span>
                                    ))}
                                </div>
                                {exp.media && (
                                    <div className="supporting-media">
                                        {exp.media.map((m,i)=>(
                                            <div 
                                                key={i} 
                                                className="media-thumb"
                                                onClick={()=>setViewer(m)}
                                            >
                                                {m.type === "image" ? (
                                                    <img src={m.src} alt="certificate"/>
                                                ):(
                                                    <div className="pdf-thumb">
                                                        <i className="bi bi-file-earmark-pdf"></i>
                                                        <span>PDF</span>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                                <div className="links">
                                    <div className="org-logos">
                                        {exp.logo && <img src={exp.logo} alt="logo" />}
                                        {exp.logo2 && <img src={exp.logo2} alt="logo" />}
                                    </div>
                                    {exp.links.map((link, i) => (
                                        <a href={link.url} target="_blank" rel="noopener noreferrer" key={i}>
                                            <i className={`bi ${link.icon}`} style={{marginRight:"5px"}}></i>
                                            {link.label}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            {viewer && (
                <div className="media-viewer" onClick={()=>setViewer(null)}>
                    <div className="viewer-content" onClick={(e)=>e.stopPropagation()}>
                        {viewer.type === "image" && (
                            <img src={viewer.src} alt="preview"/>
                        )}
                        {viewer.type === "pdf" && (
                            <iframe src={viewer.src} title="pdf"></iframe>
                        )}
                        <button className="close-btn" onClick={()=>setViewer(null)}>
                            <i className="bi bi-x-lg"></i>
                        </button>

                    </div>
                </div>
            )}
        </section>
    );
};

export default Experiences;