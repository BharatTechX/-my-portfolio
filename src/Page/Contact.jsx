import React from "react";

import { FaWhatsapp, FaGithub, FaLinkedin } from "react-icons/fa";





function Contact() {


    function handleSubmit(e) {
        e.preventDefault();

        const name = e.target.name.value
        const email = e.target.email.value
        const message = e.target.message.value







        // WhatsApp text banate hain
        let text = `
 hi! My name is : ${name}
 email:  ${email}
  message: ${message} `

        // Apna WhatsApp number with country code
        var number = "919205116480"


        // WhatsApp link

        const url = `https://wa.me/${number}?text=${encodeURIComponent(text)}`;


        // WhatsApp web open karte hain
        window.open(url, "_blank");
    }
    return (
        <>


            <div
                style={{
                    width: "100%",
                    minHeight: "100vh",
                    backgroundImage:
                        'url("https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&w=1470&q=80")',
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center"
                }}
            >

                <div style={{ width: "700px", padding: "20px", textAlign: "center", backgroundColor: "whitesmoke", borderRadius: "10%", boxShadow: "0 4px 10px rgba(230, 10, 10, 0.93)" }}>
                    <h2 style={{ fontSize: "2rem", marginBottom: "20px" }}>Contact Me via WhatsApp</h2>



                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                        <input type="text" name="name" placeholder="Your Name" required style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }} />
                        <input type="email" name="email" placeholder="Your Email" required style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }} />
                        <textarea name="message" placeholder="Your Message" required rows="5" style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }} />
                        <button type="submit" style={{ padding: "10px", borderRadius: "5px", border: "none", backgroundColor: "blue", color: "white", cursor: "pointer", fontWeight: "bold" }}>
                            Send via WhatsApp
                        </button>
                    </form>


                </div>


            </div>




            <div className="row" style={{ textAlign: "center", marginTop: "10%", backgroundColor: "whitesmoke", boxShadow: "0px 5px 10px 5px #1a189dff", borderRadius: "50px" }} >
                <h1 style={{ lineHeight: "3", fontSize: "40px", fontStyle: "italic" }}>Via Contact Us</h1>

                <div style={{ lineHeight: "7", }}>
                    <div className="col" style={{
                        display: "flex",
                        gap: "100px",
                        justifyContent: "center",
                        alignItems: "center",
                    }}>
                        <FaGithub size={40} color={"black"} />
                        <a href="https://github.com/BharatTechX" target="blank">Github</a>
                    </div>
                    <div className="col" style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",

                        gap: "200px"
                    }}>
                        <FaLinkedin size={40} color={"blue"} />
                        <a href="">LinkedIn</a>
                    </div>
                    <div className="col" style={{
                        display: "flex",
                        justifyContent: " center",
                        alignItems: "center",

                        gap: "90px"
                    }}>
                        <FaWhatsapp size={40} color={"green"} />
                        <a href="https:/wa.me/919205116480">Whatsapp</a>
                    </div>
                </div>
            </div>





        </>
    )
} export default Contact;