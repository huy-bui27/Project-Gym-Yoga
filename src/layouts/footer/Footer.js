import React from 'react';
import { FaFacebookF, FaTiktok, FaGithub } from 'react-icons/fa';
import './Footer.css';

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Cột 1: Mô tả + mạng xã hội */}
                <div className="footer-col description">
                    <p className="footer-text">
                        Fuisruam est aui dolorem ipsum ruia dolor sit amet...
                    </p>
                    <div className="footer-icons">
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="icon-square">
                            <FaFacebookF />
                        </a>
                        <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" className="icon-square dark">
                            <FaTiktok />
                        </a>
                        <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="icon-square dark">
                            <FaGithub />
                        </a>
                    </div>
                </div>

                {/* Cột 2: Opening Hours */}
                <div className="footer-col">
                    <h4>OPENING HOURS</h4>
                    <ul>
                        <li>Monday – Saturday</li>
                        <li>12.00 – 14.45exen</li>
                        <li>Sunday – Thursdayle</li>
                        <li>17.30 – 00.00</li>
                        <li>Friday – Saturday</li>
                        <li>17.30 – 00.00</li>
                    </ul>
                </div>

                {/* Cột 3: Quick Links */}
                <div className="footer-col">
                    <h4>QUICK LINKS</h4>
                    <ul>
                        <li>About</li>
                        <li>Services</li>
                        <li>Trainers</li>
                        <li>Pricing</li>
                        <li>Contact</li>
                    </ul>
                </div>

                {/* Cột 4: Contact Us */}
                <div className="footer-col">
                    <h4>CONTACT US</h4>
                    <ul>
                        <li><strong>Address:</strong></li>
                        <li>121 King Street Melbourne, 3000, Australia</li>
                        <li><strong>Email:</strong></li>
                        <li>huy2712az@gmail.com</li>
                        <li><strong>Phone:</strong></li>
                        <li>+84 3 5760 108</li>
                    </ul>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
