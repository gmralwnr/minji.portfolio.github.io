import React, { Component } from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import "react-vertical-timeline-component/style.min.css";

class Experience extends Component {
  render() {
    const { resumeExperience, resumeBasicInfo } = this.props;

    return (
      <section id="resume" className="page-section">
        {resumeExperience && resumeBasicInfo && (
          <div className="section-inner">
            <h1 className="section-heading">
              {resumeBasicInfo.section_name.experience}
            </h1>
            <VerticalTimeline>
              {resumeExperience.map((work, i) => (
                <VerticalTimelineElement
                  className="vertical-timeline-element--work"
                  date={work.years}
                  icon={<i className="fab fa-java experience-icon"></i>}
                  key={i}
                >
                  <div className="tag-list">
                    {work.mainTech.map((technology, j) => (
                      <span className="tag tag-main" key={j}>
                        {technology}
                      </span>
                    ))}
                  </div>
                  <h3 className="experience-title">{work.title}</h3>
                  <h4 className="experience-company">{work.company}</h4>
                  {work.technologies.length > 0 && (
                    <div className="tag-list">
                      {work.technologies.map((technology, j) => (
                        <span className="tag" key={j}>
                          {technology}
                        </span>
                      ))}
                    </div>
                  )}
                </VerticalTimelineElement>
              ))}
              <VerticalTimelineElement
                icon={<i className="fas fa-hourglass-start experience-icon"></i>}
              />
            </VerticalTimeline>
          </div>
        )}
      </section>
    );
  }
}

export default Experience;
