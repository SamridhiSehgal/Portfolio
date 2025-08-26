import"./FooterStyles.css";
import React from "react";
import {FaHome}from "react-icons/fa";
import {FaPhone}from "react-icons/fa";
import {FaMailBulk}from "react-icons/fa";


import {FaLinkedin}from "react-icons/fa";
import {FaGithub}from "react-icons/fa";
const Footer = () => {
    return (
        <div className="footer">
            <div className="footer-container">
                <div className="left">
                    <div className="location">
                        <FaHome size={20} style={{ color: "#fff", marginRight: "2rem" }} />
                        <div>
                            <p>Laalji Pg,Aman Vihar,Lane No-12,turner Road</p>
                            <p>Dehradun</p>
                        </div>
                    </div>
                    <div className="phone">
                        <h4><FaPhone size={20} style={{ color: "#fff", marginRight: "2rem" }} />
                            9897073245</h4>
                    </div>
                    <div className="email">
                        <h4><FaMailBulk size={20} style={{ color: "#fff", marginRight: "2rem" }} />
                            sehgalsamridhi05@gmail.com</h4>
                    </div>
                </div>
                <div className="right">
                    <div className="social" style={{display: 'flex', gap: '2.5rem', justifyContent: 'center'}}>
                        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                            <a href="https://github.com/SamridhiSehgal" target="_blank" rel="noopener noreferrer">
                                <FaGithub size={30} style={{ color: "#fff", marginBottom: '0.3rem' }} />
                            </a>
                            <a href="https://github.com/SamridhiSehgal" target="_blank" rel="noopener noreferrer" style={{color: '#ffd700', textDecoration: 'underline', fontSize: '1rem'}}>GitHub</a>
                        </div>
                        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                            <a href="https://www.linkedin.com/in/samridhisehgal/" target="_blank" rel="noopener noreferrer">
                                <FaLinkedin size={30} style={{ color: "#fff", marginBottom: '0.3rem' }} />
                            </a>
                            <a href="https://www.linkedin.com/in/samridhisehgal/" target="_blank" rel="noopener noreferrer" style={{color: '#ffd700', textDecoration: 'underline', fontSize: '1rem'}}>LinkedIn</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;