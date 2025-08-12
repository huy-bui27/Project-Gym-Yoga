import React from 'react';
import './HomeHeroSection.css';

function HeroSectionHome() {
    return (
        <section className="home-hero-section">
            <div className="home-hero-overlay" />
            <div className="home-hero-content">
                <h4 className="home-hero-subtitle animate-fade-slide delay-1">HIGH INTENSITY</h4>
                <h1 className="home-hero-title animate-fade-slide delay-2">WORKOUT</h1>
                <p className="home-hero-description animate-fade-slide delay-3">
                    Enjoy our progressive programs with world class fitness equipment, trainers
                </p>
                <button className="home-hero-button animate-fade-slide delay-4">START CONSULTING</button>
            </div>
        </section>
    );
}

export default HeroSectionHome;
