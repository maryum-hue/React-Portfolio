import React from "react";
import "../styles/SkillsCircle.css";

const SkillCircle = () => {
  return (
    <div className="container-fluid" style={{ backgroundColor: "black" }}>
      <div className="skill-circle-container">
        <div className="center-dot"></div>

        <div className="skill html">HTML</div>
        <div className="skill css">CSS</div>
        <div className="skill js">JavaScript</div>
        <div className="skill react">React</div>
        <div className="skill bs">Bootstrap</div>
        <div className="skill ts">TypeScript</div>
      </div>
    </div>
  );
};

export default SkillCircle;
