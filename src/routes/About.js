import React from'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import HeroImg2 from "../components/HeroImg2";
const About = () => {
  return (
    <div>
      <Navbar />
  <HeroImg2 heading="ABOUT."  />
      <div style={{
        maxWidth: '700px',
        margin: '2rem auto',
        background: 'rgba(0,0,0,0.7)',
        color: '#fff',
        borderRadius: '12px',
        padding: '2rem',
        textAlign: 'center',
        fontSize: '1.2rem',
        boxShadow: '0 4px 24px #000a'
      }}>
        <h2 style={{color: '#ffd700', marginBottom: '1rem'}}></h2>
        <p>
          Hi, I'm Samridhi Sehgal—a curious, passionate, and ambitious developer who loves diving into real-life problems and building creative solutions. I specialize in front-end development, always eager to learn new technologies and deliver user-friendly, impactful web experiences.
        </p>
      </div>
      <Footer />
    </div>
  );
};
export default About;