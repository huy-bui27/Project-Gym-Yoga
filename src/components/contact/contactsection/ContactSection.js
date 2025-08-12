import React, { useState } from 'react';
import './ContactSection.css';

function ContactSection() {
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        email: '',
        customerCode: '',
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: '' }); // Clear error
    };

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        let newErrors = {};

        if (!formData.fullName.trim()) newErrors.fullName = 'Vui lòng nhập họ và tên.';
        if (!formData.phone.trim()) newErrors.phone = 'Vui lòng nhập số điện thoại.';
        if (!formData.email.trim()) {
            newErrors.email = 'Vui lòng nhập email.';
        } else if (!validateEmail(formData.email)) {
            newErrors.email = 'Email không hợp lệ.';
        }
        if (!formData.customerCode.trim()) newErrors.customerCode = 'Vui lòng nhập mã khách hàng.';

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
            alert('Gửi thông tin thành công!');

        }
    };

    return (
        <section className="contact-section">
            <div className="contact-overlay">
                <div className="contact-form-container">
                    <p className="contact-subtitle">CONTACT US</p>
                    <h2 className="contact-title">SEND US A MESSAGE & JOIN OUR TEAM</h2>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="contact-input-group">
                            <label htmlFor="fullName">Họ và tên</label>
                            <input
                                type="text"
                                id="fullName"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                            />
                            {errors.fullName && <span className="error">{errors.fullName}</span>}
                        </div>

                        <div className="contact-input-group">
                            <label htmlFor="phone">Số điện thoại</label>
                            <input
                                type="text"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                            />
                            {errors.phone && <span className="error">{errors.phone}</span>}
                        </div>

                        <div className="contact-input-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                            />
                            {errors.email && <span className="error">{errors.email}</span>}
                        </div>

                        <div className="contact-input-group">
                            <label htmlFor="customerCode">Mã khách hàng</label>
                            <input
                                type="text"
                                id="customerCode"
                                name="customerCode"
                                value={formData.customerCode}
                                onChange={handleChange}
                            />
                            {errors.customerCode && <span className="error">{errors.customerCode}</span>}
                        </div>

                        <button type="submit" className="contact-submit-btn">Bấm vào đây</button>
                    </form>
                </div>
            </div>
        </section>
    );
}

export default ContactSection;
