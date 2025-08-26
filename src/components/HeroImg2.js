import "./HeroImg2Styles.css";
import React from "react";

const HeroImg2 = ({ heading, text }) => {
    return (
        <div className="hero-img2">
            <div className="hero-img2-content">
                <h1>{heading}</h1>
                <p>{text}</p>
            </div>
        </div>
    );
};

export default HeroImg2;