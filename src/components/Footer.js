import"./FooterStyles.css";
import React from "react";
import {FaHome}from "react-icons/fa";
import {FaPhone}from "react-icons/fa";
import {FaMailBulk}from "react-icons/fa";
import {FaFacebook}from "react-icons/fa";
import {FaTwitter}from "react-icons/fa";
import {FaLinkedin}from "react-icons/fa";
import {FaGithub}from "react-icons/fa";
const Footer=()=>{
    return(
        <div className="footer">
            <div className="footer-container">
                <div className="left">
                    <div className="location">
                        <FaHome size={20} style={{color:"#fff",marginRight:"2rem"}}/>
                  <div>
                            <p>Laalji</p>
                            <p>Dehradun</p>
                        </div>
                       </div>
                       <div className="phone">

                        <h4><FaPhone size={20} style={{color:"#fff",marginRight:"2rem"}}/>
                        9897073245</h4>
                        </div>
                       
                        
                       
                    <div className="email">
                        <h4><FaMailBulk size={20} style={{color:"#fff",marginRight:"2rem"}}/>
                        sehgalsamridhi05@gmail.com</h4>
                    </div>
        </div>
        </div>
    <div className="right">
        <h4>About me</h4>
        <p>This is me Samridhi Sehgal.</p>
        <div className="social">
           <FaFacebook
           size={30}
           style={{color:"#fff",marginRight:"1rem"}}
           />
            <FaTwitter 
            size={30}
            style={{color:"#fff",marginRight:"1rem"}}
            />
            <FaLinkedin
            size={30}
            style={{color:"#fff",marginRight:"1rem"}}
            />
            <FaGithub
            size={30}
            style={{color:"#fff",marginRight:"1rem"}}
            />

        </div>

    </div>
    </div>);
};