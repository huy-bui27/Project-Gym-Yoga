import React from 'react';
import './HomeAboutUs.css';

function HomeAbout() {
    return (
        <section className="home-about-section">
            <div className="home-about-overlay">
                <div className="home-about-container">
                    <div className="home-about-content">
                        <p className="home-about-label">ABOUT US</p>
                        <h2 className="home-about-title">
                            WELCOME TO THE<br />XTREME FITNESS
                        </h2>
                        <p className="home-about-description">
                            Euis aute irure dolor in reprehenderit in voluptate velit esse
                            cillum dolore eu fugiat nulla pariatur ex sint occaecat cupidatat
                            non proident, sunt in culpa qui officia deserunt mollit anim laborum.
                        </p>

                        <div className="home-about-stats">
                            <div className="home-about-stat">
                                <h3 className="home-about-stat-number">600+</h3>
                                <p className="home-about-stat-label">SUCCESS PROGRAM</p>
                            </div>
                            <div className="home-about-stat">
                                <h3 className="home-about-stat-number">2560+</h3>
                                <p className="home-about-stat-label">PERFECT BODIES</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HomeAbout;
