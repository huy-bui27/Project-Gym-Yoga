// ExpertCoachHome.jsx
import React, { useEffect, useRef } from 'react';
import './HomeExpertCoaches.css';

const coaches = [
    {
        name: 'Gorden Qlark',
        title: 'FITNESS COACH',
        image:
            'https://lh3.googleusercontent.com/394k4LC4FIXEgSdud2EXjEn21XV0GSX-Bq899imCgJNqGBueJasrAo3lfK52QHJzKnr-ImsRqVrBILUZ7_pNEMocCnBKk8Rg=rw-w327',
    },
    {
        name: 'Moniqa Linda',
        title: 'FITNESS COACH',
        image:
            'https://lh3.googleusercontent.com/WzZilPZFHz7hwOe_TmljY9uJoDgr13lqJAnn2FolAG8EGbhFCl7fI7XuxKfMx9-4qjtbUQXMEkEbz79vUOcQ7r6Ku054wDZ7=rw-w327',
    },
    {
        name: 'Robert Jessi',
        title: 'CROSSFIT COACH',
        image:
            'https://lh3.googleusercontent.com/SKm4c2mgxKM24IfyNnyaZjwhB4HXAGjVNBVfo2r8eWnW9VmJ2p5pJQUz-91PWV14Pm0h-Jx4aRnkDy87wcjZvtq9NZasGkoSZg=rw-w327',
    },
    {
        name: 'Willimes Haniq',
        title: 'CROSSFIT COACH',
        image:
            'https://lh3.googleusercontent.com/MT4RhHuUxw4fTk2-IAszvqhRrvIuJYfmhNG2sFIaLlyNwg2BhO4r_q3AEJYjGt3vAhta9cyNyg0qUSm-FItEhuVXtomCbP9p_w=rw-w327',
    },
];

const ExpertCoachHome = () => {
    const coachRefs = useRef([]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('home-show');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.2 }
        );

        coachRefs.current.forEach(ref => {
            if (ref) observer.observe(ref);
        });
    }, []);

    return (
        <section className="home-coach-section">
            <div className="home-coach-container">
                <h2 className="home-coach-title">Expert Coaches</h2>
                <p className="home-coach-subtitle">Meet Experts Trainers</p>
                <div className="home-coach-list">
                    {coaches.map((coach, index) => (
                        <div
                            className="home-coach-card"
                            key={index}
                            ref={el => (coachRefs.current[index] = el)}
                            style={{ transitionDelay: `${index * 0.2}s` }}
                        >
                            <div className="home-coach-content">
                                <h3 className="home-coach-name">{coach.name}</h3>
                                <p className="home-coach-role">{coach.title}</p>
                            </div>
                            <div className="home-coach-img">
                                <img src={coach.image} alt={coach.name} />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ExpertCoachHome;
