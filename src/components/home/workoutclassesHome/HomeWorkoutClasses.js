import React from "react";
import "./HomeWorkoutClasses.css";
import { FaDumbbell, FaChalkboardTeacher } from "react-icons/fa";
import { MdOutlineEventNote } from "react-icons/md";
import { IoMdBicycle } from "react-icons/io";

const WorkoutClassesHome = () => {
    const services = [
        {
            icon: <IoMdBicycle />,
            title: "Exercise cycle",
            desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
        },
        {
            icon: <FaChalkboardTeacher />,
            title: "Expert Trainers",
            desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
        },
        {
            icon: <MdOutlineEventNote />,
            title: "Workout Schedule",
            desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
        },
        {
            icon: <FaDumbbell />,
            title: "Weight Training",
            desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.",
        },
    ];

    return (
        <section className="home-workout-section">
            <div className="home-workout-container">
                <h2 className="home-workout-title">Workout Classes</h2>
                <p className="home-workout-subtitle">Build your body strong</p>

                <div className="home-workout-grid">
                    {services.map((item, index) => (
                        <div className="home-workout-card" key={index}>
                            <div className="home-workout-icon">{item.icon}</div>
                            <h3 className="home-workout-card-title">{item.title}</h3>
                            <p className="home-workout-card-desc">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WorkoutClassesHome;
