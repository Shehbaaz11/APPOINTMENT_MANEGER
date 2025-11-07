import React from "react";
import Hero from "../components/Hero";
import Biography from "../components/Biography";

const AboutUs = () => {
  return (
    <>
      <Hero
        title={"Learn More About Us | ZeeCare Medical Institute"}
        imageUrl={"/about.png"}
        style={{ margin:"20px" }}

      />

      <Biography imageUrl={"/whoweare.png"} className="animated-image" />
    </>
  );
};

export default AboutUs;
