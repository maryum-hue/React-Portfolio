import React from "react";
import "../styles/Main.css";

const MainSection = () => {
  return (
    <div className="main-section">
      <div className="main-content">
        <h1>Hi, I'm Maryum</h1>
        <h2>Frontend Developer</h2>

        <p>
          I build modern, responsive and beautiful web experiences using React,
          JavaScript and clean UI design.
        </p>

        <div className="main-btns ">
          <a href="#projects" className="glow-button">View Projects</a>
          <a href="#contact" className="glow-button">Hire Me</a>
        </div>
      </div>

     <div className="image-wrapper">
  <div className="main-image"></div>
</div>
    </div>
  );
};

export default MainSection;
