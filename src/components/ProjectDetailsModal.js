import React, { Component } from "react";
import { Modal } from "react-bootstrap";
import AwesomeSlider from "react-awesome-slider";
import AwesomeSliderStyles from "../scss/light-slider.scss";
import AwesomeSliderStyles2 from "../scss/dark-slider.scss";
import "react-awesome-slider/dist/custom-animations/scale-out-animation.css";

class ProjectDetailsModal extends Component {
  render() {
    const { show, onHide, data } = this.props;
    const { title, startDate, description, url } = data;
    const technologies = data.technologies || [];
    const images = data.images || [];

    return (
      <Modal
        show={show}
        onHide={onHide}
        size="lg"
        aria-labelledby="project-modal-title"
        centered
        className="project-modal"
      >
        <button
          type="button"
          className="project-modal-close"
          onClick={onHide}
          aria-label="닫기"
        >
          <i className="fas fa-times"></i>
        </button>
        <AwesomeSlider
          cssModule={[AwesomeSliderStyles, AwesomeSliderStyles2]}
          animation="scaleOutAnimation"
          className="slider-image"
        >
          {images.map((image, i) => (
            <div key={i} data-src={`${process.env.PUBLIC_URL}/${image}`} />
          ))}
        </AwesomeSlider>
        <div className="project-modal-body">
          <h3 id="project-modal-title">
            {title}
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <i className="fab fa-github"></i>
              </a>
            )}
          </h3>
          <p className="project-period">{startDate}</p>
          <p className="project-description">{description}</p>
          <div className="tag-list">
            {technologies.map((technology, i) => (
              <span className="tag" key={i}>
                <i className={technology.class} aria-hidden="true"></i>
                {technology.name}
              </span>
            ))}
          </div>
        </div>
      </Modal>
    );
  }
}

export default ProjectDetailsModal;
