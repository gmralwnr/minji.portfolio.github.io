//npm run deploy
import React, { Component } from "react";
import "../scss/about.scss";

class About extends Component {
  render() {
    const { image, name = "" } = this.props.sharedBasicInfo || {};
    const info = this.props.resumeBasicInfo;

    return (
      <section id="about" className="page-section">
        {info && (
          <div className="section-inner">
            <h1 className="section-heading">{info.section_name.about}</h1>
            <div className="about-grid">
              <div className="surface-card about-photo">
                {image && (
                  <img
                    src={`${process.env.PUBLIC_URL}/${image}`}
                    alt={name.replace(/[{}]/g, "").trim()}
                  />
                )}
              </div>
              <div className="surface-card about-text">
                <p className="about-lead">{info.description_header}</p>
                <p className="about-highlight">{info.description}</p>
                <p>{info.description1}</p>
                <p>{info.description2}</p>
              </div>
            </div>
          </div>
        )}
      </section>
    );
  }
}

export default About;
