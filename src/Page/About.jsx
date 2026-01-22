import React from "react";
import logo from "../assets/logo.jpg"

function About() {
  return (
    <div className="row d-flex  justify-content-center  p-4" style={{ borderRadius: "10px", backgroundImage: 'url("https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1470&q=80")' }}>
      {/* Left: Profile Image */}
      <div className="col-md-4 text-center mb-3">
        <img
          src={logo}
          alt="Profile"
          style={{
            width: "250px",
            height: "250px",
            objectFit: "cover",
        objectPosition: "50% 20%",
        borderRadius:"30px"


          }}
        />
      </div>

      {/* Right: About Content */}
      <div className="col-md-8">
        <div className="card w-100">
          <div className="card-body">
            <h1 className="card-title">Hello!</h1>
            <h4 className="card-title">About Me</h4>
            <p className="card-text">
              Hi! I’m Bharat — a Frontend Web Developer. I build modern, clean, and mobile-friendly websites using HTML, CSS, JavaScript, React, and Bootstrap. I love turning creative ideas into beautiful website designs. I always focus on writing clean code, creating fast websites, and delivering the best user experience.
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
