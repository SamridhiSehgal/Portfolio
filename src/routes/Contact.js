import React from'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer'; 
import HeroImg2 from "../components/HeroImg2";

const Contact = () => {
  return (
    <div>
      <Navbar />
         <HeroImg2 heading="CONTACT." text="For more details please contact me" />
         <div style={{textAlign: 'center', margin: '2rem 0', color: '#ffd700', fontWeight: 600, fontSize: '1.3rem', letterSpacing: '1px'}}>
           
         </div>
      <Footer />
    </div>
  );
};

export default Contact;