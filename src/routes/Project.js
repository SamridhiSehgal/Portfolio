


import Navbar from "../components/Navbar";
import HeroImg2 from "../components/HeroImg2";
import Footer from "../components/Footer";
import "../components/ProjectShowcase.css";
import RentEaseImg from "../assets/RentEase.png";
import EcommerceImg from "../assets/ecommerce.jpeg";
import IntroBgImg from "../assets/intro-bg.jpeg";
import RentPredictionImg from "../assets/RentPredictor.jpeg";
import VaakyaVoiceImg from "../assets/Vaakya-Voice.png";



const projects = [
  {
    title: "RentEase - House Rental System",
    desc: "A modern platform designed for owners and tenants to have a seamless communication.Landlords can list their properties and teanants can search,browse ,confirm according to their needs.The Landlords and tenants can access through user authentication,can have a chat for seamless communication and do transactions seamlessly for listing, searching, and managing house rentals with user authentication and payment integration.",
    img: RentEaseImg
  },
  {
    title: "WelcomeFashion",
  desc: "A full-featured online store with a modern product catalog, shopping cart, secure checkout, user authentication, and an advanced admin dashboard for inventory and order management. Features real-time order tracking, product reviews, discount management, and analytics. Built with a focus on responsive design, seamless user experience, and scalability for high traffic.",
  img: EcommerceImg
  },
  {
    title: "Rent Prediction",
  desc: "A data-driven machine learning project that predicts house rent prices using advanced regression models. It analyzes location, amenities, facilities, historical data, and current market trends to provide accurate rent estimates for both tenants and landlords. Includes interactive data visualization dashboards and an intuitive user interface for exploring predictions.",
  img: RentPredictionImg 
  },
  {
    title: "Vaakya-Voice",
  desc: "A smart accessibility app that converts speech to text and text to speech in real time, supporting multiple languages and dialects. Features include voice commands, language selection, adjustable speech speed, and a user-friendly interface for enhanced communication. Designed for accessibility, education, and productivity use cases.",
    img:VaakyaVoiceImg
  }
];

const Project = () => {
  return (
    <div>
      <Navbar />
      <HeroImg2 heading="PROJECTS." text="Some of my most recent works" />
      <section className="project-showcase">
        <h2 className="project-title">My Projects</h2>
        <div className="project-cards">
          {projects.map((project, idx) => (
            <div className="project-card" key={idx}>
              {project.img && (
                <img src={project.img} alt={project.title} className="project-image" />
              )}
              <h3>{project.title}</h3>
              <p>{project.desc}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Project;