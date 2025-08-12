import React from "react";
import "./AboutWelcome.css";

const WelcomeBanner = () => {
    return (
        <section className="welcome-banner">
            <div className="welcome-image"></div>
            <div className="welcome-content">
                <h1 className="welcome-title">WELCOME TO THE <br/>XTREME FITNESS</h1>
                <p className="welcome-description">
                    Euis aute irure dolor in reprehenderit in voluptate velit esse
                    cillum dolore eu fugiat nulla pariatur ex sint occaecat cupidatat
                    non proident, sunt in culpa qui officia deserunt mollit anim
                    laborum. Dolore eu fugiat nulla pariatur ex sint occaecat cui non
                    proident sunt in culpa qui officia.
                </p>
            </div>
        </section>
    );
};

export default WelcomeBanner;