import React, { Component } from "react";
import ProjectDetailsModal from "./ProjectDetailsModal";

class Projects extends Component {
  constructor(props) {
    super(props);
    this.state = {
      deps: {},
      detailsModalShow: false,
    };
  }

  render() {
    const { resumeProjects, resumeBasicInfo } = this.props;
    const detailsModalShow = (data) =>
      this.setState({ detailsModalShow: true, deps: data });
    const detailsModalClose = () => this.setState({ detailsModalShow: false });

    return (
      <section id="portfolio" className="page-section">
        {resumeProjects && resumeBasicInfo && (
          <div className="section-inner">
            <h1 className="section-heading">
              {resumeBasicInfo.section_name.projects}
            </h1>
            <div className="project-grid">
              {resumeProjects.map((project) => (
                <button
                  type="button"
                  className="surface-card project-card"
                  key={project.title}
                  onClick={() => detailsModalShow(project)}
                >
                  <img
                    src={`${process.env.PUBLIC_URL}/${project.images[0]}`}
                    alt=""
                  />
                  <span className="project-name">{project.title}</span>
                  <span className="project-period">{project.startDate}</span>
                </button>
              ))}
            </div>
          </div>
        )}
        <ProjectDetailsModal
          show={this.state.detailsModalShow}
          onHide={detailsModalClose}
          data={this.state.deps}
        />
      </section>
    );
  }
}

export default Projects;
