import React from 'react';
import './AboutTimeline.css';

const timelineData = [
    {
        year: '2013',
        title: 'Building Foundations',
        text: 'Lorem Ipsum is simply dummy text of the printing and typesetting.',
    },
    {
        year: '2017',
        title: 'Enhancing Engagement',
        text: 'Lorem Ipsum is simply dummy text of the printing and typesetting.',
    },
    {
        year: '2019',
        title: 'Improved Experience',
        text: 'Lorem Ipsum is simply dummy text of the printing and typesetting.',
    },
    {
        year: '2024',
        title: 'Technological Integration',
        text: 'Lorem Ipsum is simply dummy text of the printing and typesetting.',
    },
];

const AboutTimeline = () => {
    return (
        <section className="about-timeline-section">
            <div className="about-timeline-container">
                {timelineData.map((item, index) => (
                    <div className="about-timeline-card" key={index}>
                        <div className="about-timeline-icon">▶</div>
                        <h3 className="about-timeline-year">{item.year}</h3>
                        <h4 className="about-timeline-title">{item.title}</h4>
                        <p className="about-timeline-text">{item.text}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default AboutTimeline;
