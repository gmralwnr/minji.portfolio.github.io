import React, { Component } from "react";
import Switch from "react-switch";
import Ribbon from "./Ribbon";
import "../scss/hero.scss";

class Header extends Component {
  constructor() {
    super();
    this.state = { checked: false };
    this.onThemeSwitchChange = this.onThemeSwitchChange.bind(this);
  }

  onThemeSwitchChange(checked) {
    this.setState({ checked });
    this.setTheme();
  }

  setTheme() {
    var dataThemeAttribute = "data-theme";
    var body = document.body;
    var newTheme =
      body.getAttribute(dataThemeAttribute) === "dark" ? "light" : "dark";
    body.setAttribute(dataThemeAttribute, newTheme);
  }

  render() {
    const { name = "", email, titles = [], social = [] } =
      this.props.sharedData || {};
    const displayName = name.replace(/[{}]/g, "").trim();
    const github = social.find((network) => network.name === "github");
    const skillNames = this.props.sharedSkills
      ? this.props.sharedSkills.icons.map((skill) => skill.name)
      : [];

    return (
      <header id="home" className="hero">
        <div className="hero-tools">
          {github && (
            <a
              href={github.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <i className={github.class}></i>
            </a>
          )}
          <Switch
            aria-label="Dark mode"
            checked={this.state.checked}
            onChange={this.onThemeSwitchChange}
            offColor="#9cc3cf"
            onColor="#353535"
            className="react-switch"
            width={72}
            height={34}
            uncheckedIcon={
              <span
                className="iconify"
                data-icon="twemoji:owl"
                data-inline="false"
                style={{
                  display: "block",
                  height: "100%",
                  fontSize: 20,
                  textAlign: "end",
                  marginLeft: "6px",
                  color: "#353239",
                }}
              ></span>
            }
            checkedIcon={
              <span
                className="iconify"
                data-icon="noto-v1:sun-with-face"
                data-inline="false"
                style={{
                  display: "block",
                  height: "100%",
                  fontSize: 20,
                  textAlign: "end",
                  marginLeft: "6px",
                  color: "#353239",
                }}
              ></span>
            }
            id="icon-switch"
          />
        </div>

        {displayName && (
          <>
            <p className="hero-greeting">Hi, I’m</p>
            <h1 className="hero-name">{displayName}</h1>
            <p className="hero-role">{titles[0]}</p>
            <a className="hero-email" href={`mailto:${email}`}>
              {email}
            </a>
          </>
        )}

        <Ribbon items={titles} className="ribbon-accent" />
        <Ribbon items={skillNames} className="ribbon-plain" />
      </header>
    );
  }
}

export default Header;
