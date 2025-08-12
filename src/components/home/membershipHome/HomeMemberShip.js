import React from 'react';
import './HomeMemberShip.css';

function MembershipPlans() {
    return (
        <section className="home-membership-section">
            <div className="home-membership-container">
                <div className="home-membership-card">
                    <h3 className="home-membership-title">BASIC GYM</h3>
                    <p className="home-membership-price"><span>$45</span> Monthly</p>
                    <ul className="home-membership-features">
                        <li>Unlimited club access</li>
                        <li>Group attendance</li>
                        <li>Gym visits</li>
                        <li>Visits to the bath complex</li>
                        <li>Gym, fight club</li>
                    </ul>
                    <button className="home-membership-button">Join now</button>
                </div>

                <div className="home-membership-card">
                    <h3 className="home-membership-title">STANDARD GYM</h3>
                    <p className="home-membership-price"><span>$50</span> Monthly</p>
                    <ul className="home-membership-features">
                        <li>Unlimited club access</li>
                        <li>Group attendance</li>
                        <li>Gym visits</li>
                        <li>Visits to the bath complex</li>
                        <li>Gym, fight club</li>
                    </ul>
                    <button className="home-membership-button">Join now</button>
                </div>

                <div className="home-membership-card">
                    <h3 className="home-membership-title">PREMIUM GYM</h3>
                    <p className="home-membership-price"><span>$60</span> Monthly</p>
                    <ul className="home-membership-features">
                        <li>Unlimited club access</li>
                        <li>Group attendance</li>
                        <li>Gym visits</li>
                        <li>Visits to the bath complex</li>
                        <li>Gym, fight club</li>
                    </ul>
                    <button className="home-membership-button">Join now</button>
                </div>
            </div>
        </section>
    );
}

export default MembershipPlans;
