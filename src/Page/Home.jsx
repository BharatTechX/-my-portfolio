import React from "react";
import About from './About';
import "./Home.css"

function Home() {
  return (
    
    <div className="text-center"  style={{ height:"900px",}}>
      <h1 className="text-4xl font-bold mb-4">Welcome to My Portfolio</h1>
      <p className="text-lg mb-10">Hi! I am Bharat, a Frontend Web Developer.</p>
<div className="animation">
      {/* About component ko yahan render kar rahe hain */}
      <div style={{marginTop:"100px", backgroundColor:"white!important" }}>
        <About />
      </div>
    </div>
    </div>
  );
}

export default Home;
