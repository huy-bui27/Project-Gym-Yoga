import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import './TrainersSection.css';

const coaches = [
    {
        name: 'CHARLES MALLISTER',
        role: 'Crossfit Coach',
        image: 'https://lh3.googleusercontent.com/PeNPXgASEGxhYh1NxXzZwG4H43ZxbgWr6n6HhMyk9D_B8FzEL_dr_tjpxiHk-reyUswXTiWUIJhI0UbI-C8wyefKzqHm_oVceg=rw-w314',
    },
    {
        name: 'RAYMOND BROWN',
        role: 'Cardio & Conditioning',
        image: 'https://lh3.googleusercontent.com/hLh2L9wWFZHc0picDIRgw9DOrV5fWdbYqdlLfn_xcuJKtDXdXLYcsiEToh-_uegYNnIQYcVm6wn7P260ljYI3FxLqJazXESg=rw-w314',
    },
    {
        name: 'JONATHAN DOE',
        role: 'Strength Trainer',
        image: 'https://lh3.googleusercontent.com/OtSHntFjHKGuRHpcG2R9zQEET5xQVX7jE0Xb2F3tnaGlo_RjBHLWq9Z1G7abN71So0Jcd4MRyIYOKQztyIDAPYggILt9Z-I=rw-w314',
    },
    {
        name: 'AMANDA SMITH',
        role: 'Yoga Instructor',
        image: 'https://lh3.googleusercontent.com/E60GllA-hiRsZh2HBJ5UhRthsg3sVqOesixyK72lNxyxNRP6mN7B6KOVk8hf3W8sotH0_JLaOYUyFb-9bhBH6riV2p7I-k3K=rw-w314',
    },
    {
        name: 'LINDA RODRIGUEZ',
        role: 'Pilates Coach',
        image: 'https://lh3.googleusercontent.com/SogKESXXVmkqTzDkDixIzuUFXEAKXdb78gK5C-5f7WkzWAfzNuRdRukcieZCWAKkByM-TDHRqQYXwKPaFH-lbxey7jSOBeOVMA=rw-w314',
    },
    {
        name: 'MICHAEL JOHNSON',
        role: 'Bodybuilding Expert',
        image: 'https://lh3.googleusercontent.com/QeqFH-ltuHnQfJG8bwfbDdkqJBnAXuQghAlxmrpiXQuG0NGlj6GJKrmSgXBHSMcGn-AvVbbbD41HBpyHwlvCQp6Q8m_vokBY=rw-w314',
    },
];

function TrainersSection() {
    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    return (
        <section className="trainers-section">
            <div className="trainers-header">
                <h5 className="trainers-subtitle">TEAM MEMBERS</h5>
                <h2 className="trainers-title">TEAM OF EXPERT COACHES</h2>
            </div>

            <div className="trainers-list">
                {coaches.map((coach, index) => (
                    <div
                        className="trainer-card"
                        key={index}
                        data-aos="fade-up"
                        data-aos-delay={index * 100}
                    >
                        <img src={coach.image} alt={coach.name} className="trainer-img" />
                        <h4 className="trainer-name">{coach.name}</h4>
                        <p className="trainer-role">{coach.role}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default TrainersSection;
