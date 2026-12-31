import React, { Component } from "react";

class Skills extends Component {
  render() {
    const { sharedSkills, resumeBasicInfo } = this.props;

    return (
      <section id="skills" className="page-section">
        {sharedSkills && resumeBasicInfo && (
          <div className="section-inner">
            <h1 className="section-heading">
              {resumeBasicInfo.section_name.skills}
            </h1>
            <ul className="skill-grid">
              {sharedSkills.icons.map((skill, i) => (
                <li className="surface-card skill-card" key={i}>
                  <i className={skill.class} aria-hidden="true"></i>
                  <span>{skill.name}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    );
  }
}

export default Skills;
