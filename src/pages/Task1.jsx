import React from "react";
import Card from "../component/Card";
import clarity from "../assets/clarity.png";
import doing from "../assets/doing.png";
import showcase from "../assets/showcase.png";
import support from "../assets/support.png";
import clarityHoverMan from "../assets/clarityHoverMan.png";
import wow from "../assets/wow.png";
import doingHover1 from "../assets/doing-hover-image1.png";
import doingHover2 from "../assets/doing-hover-image2.png";
import SlideCard from "../component/SlideCard";

const Task1 = () => {
  return (
    <div className="container">
      <div className="heading">
        <p className="feature_note">
          Note: Hover the component to view the animation & Click the arrow icon
        </p>
      </div>
      <div className="content">
        <div className="feature-section">
          <div className="feature-content">
            <p className="feature-subtitle">Your SkillShikshya Journey</p>
            <p className="feature-title">
              <span className="green">Step</span> In.{" "}
              <span className="green">Skill</span> Up.{" "}
              <span className="green">Stand </span> Out. 🚀
            </p>
          </div>
        </div>
        <div className="grid">
          <Card
            image={clarity}
            title="Start with Clarity"
            subtitle="Step into a better learning path."
            description="Overwhelmed by too many learning options? SkillShikshya provides a clear, curated roadmap from the start. Whether you're a beginner or upskilling, we have a path tailored to your growth."
            cardClass="card-clarity"
            imageClass="img-clarity"
          >
            <SlideCard
              bgClass="slide-card-clarity"
              text={[
                "Clarity unlocked—stickers, sips, and skills all in one go!"
              ]}
              images={[clarityHoverMan]}
            />
          
            
          </Card>
          <Card
            image={doing}
            title="Learn by Doing"
            subtitle="Practical skills, real projects."
            description="Theory is great, but action is better. At SkillShikshya, you learn by doing. Hands-on projects and real-world scenarios help you build, break, and create—leading to true mastery."
            cardClass="card-doing"
            imageClass="img-doing"
          >
            <SlideCard
              bgClass="slide-card-doing"
              text={[
                "Focused faces—learning mode: ON!",
                "Laptops, lessons, and a whole lot of growth!",
              ]}
              images={[doingHover1, doingHover2]}
            />
          </Card>

          <Card
            image={support}
            title="Get Mentored & Supported"
            subtitle="You're not learning alone."
            description="Stuck or need feedback? SkillShikshya’s community of mentors and learners has your back with live support, interactive discussions, and expert insights. You’re never on your own."
            cardClass="card-support"
            imageClass="img-support"
          />

          <Card
            image={showcase}
            title="Achieve & Showcase"
            subtitle="Build your portfolio, get job-ready."
            description="Your journey ends with achievement. Each completed project builds a portfolio showcasing your skills and job readiness, bringing you closer to that dream job, promotion, or your own venture."
            cardClass="card-showcase"
            imageClass="img-showcase"
          />
          {/* <SlideCard
            bgClass="slide-card-doing"
            text="Focused faces—learning mode: ON!"
            images={[doingHover1, doingHover2]}
          /> */}
        </div>
      </div>
    </div>
  );
};

export default Task1;
