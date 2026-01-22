import React from "react";
import logo1 from "../assets/logo1.png"
import logo2 from "../assets/logo2.png"
import logo3 from "../assets/logo3.png"

function Project() {
  return (
    <>
      <div className="container py-4" style={{marginTop:"20px"}}>

        <h2 className="text-center mb-4">My Projects</h2>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          
          {/* CARD 1 */}
          <div className="col">
            <div className="card h-100 shadow">
              <img
               src={logo1}
                className="card-img-top"
                alt="project"
               style={{ objectFit: "cover" , width: "400px",  }} />
              <div className="card-body mt-4">
                <h5 className="card-title">Hospital Website</h5>
                <p className="card-text">
            This is a demo hospital website project created for portfolio purposes. It showcases a modern UI, responsive design, and basic features commonly used in healthcare websites.
                </p>
                <a href="https://shiva-hospital.netlify.app" target="_blank">    <button type="button" class="btn btn-primary">click Now</button>  </a>
               
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="col">
            <div className="card h-100 shadow">
              <img
              src={logo2}
                className="card-img-top w-100"
                alt="project"
              style={{  objectFit: "cover" ,width:"200px" }} />
              <div className="card-body mt-3">
                <h5 className="card-title">Shiva Tech – Digital Graphic Services</h5>
                <p className="card-text">

                  Shiva Tech is a demo digital graphic services website created for my portfolio, focusing on branding, UI design, and responsive layouts.
                </p>
                <a href="https://shivtechx.netlify.app" target="_blank">
                <button type="button" class="btn btn-primary mt-4">click Now</button>
                </a>
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="col">
            <div className="card h-100 shadow">
              <img
                    src={logo3}
                className="card-img-top w-100"
                alt="project"
              style={{ height: "200px", objectFit: "cover" }} />
              <div className="card-body">
                <h5 className="card-title">Your Online Store</h5>
                <p className="card-text">
                  This is a demo e-commerce shopping website created for portfolio purposes. It features a modern UI, responsive layout, product listing, and shopping experience design.
                </p>
                <button type="button" class="btn btn-primary mt-4">click Now</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default Project;
