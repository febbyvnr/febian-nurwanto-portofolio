export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-inner">
                <div className="footer-left">
                    <h3 className="footer-logo">FEBIAN NURWANTO</h3>
                    <p className="footer-tag">
                        febbyvenera@gmail.com | +62 823 2630 5293
                    </p>
                </div>
                {/* <div className="footer-links">
                    <a href="/">HOME</a>
                    <a href="/experience">EXPERIENCES</a>
                    <a href="/projects">PROJECTS</a>
                    <a href="/about">ABOUT</a>
                </div> */}
                <div className="footer-social">
                    <a href="https://github.com/febbyvnr"><i className="bi bi-github"></i></a>
                    <a href="https://www.linkedin.com/in/febiannurwanto"><i className="bi bi-linkedin"></i></a>
                    <a href="https://wa.me/6282326305293" target="_blank" rel="noopener noreferrer"><i className="bi bi-whatsapp"></i></a>
                    <a href="https://www.instagram.com/febbyvnrw/"><i className="bi bi-instagram"></i></a>
                    <a href="mailto:febbyvenera@gmail.com?subject=Portfolio Inquiry&body=Hello Febian, I saw your portfolio..."><i className="bi bi-envelope"></i></a>
                </div>
            </div>
            <div className="footer-bottom">
                © {new Date().getFullYear()} Febian Nurwanto. All rights reserved.
            </div>
        </footer>
    )
}