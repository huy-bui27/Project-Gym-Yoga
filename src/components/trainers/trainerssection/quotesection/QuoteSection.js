import React from 'react';
import './QuoteSection.css';

function QuoteSection() {
    return (
        <section className="quote-section">
            <div className="quote-container">
                <p className="quote-text">
                    “SUCCESS USUALLY COMES TO THOSE WHO <br /> ARE TOO BUSY TO BE LOOKING FOR IT.”
                </p>
                <img src="https://lh3.googleusercontent.com/mXpW40rP4fVuMRJ08lqj4x-jLHVxMZc6j56vup_kngwX679DmfNEcbpRBlfUHHILfJCwWMiQ7xRB32J_7RE3n2sRbJAQG6ng=rw-w228" alt="Coach" className="quote-avatar" />
            </div>
        </section>
    );
}

export default QuoteSection;
