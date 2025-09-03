

import React, { Component } from "react";
import { Link } from "react-router-dom";
import PropTypes from "prop-types";

class Page_header extends Component {
  static propTypes = {
    headertitle: PropTypes.string,
    subheader: PropTypes.string,
  };

  render() {
    let HeaderTitle = this.props.headertitle;
    let publicUrl = process.env.PUBLIC_URL + "/";
    let Subheader = this.props.subheader ? this.props.subheader : HeaderTitle;

    return (
      <div
        className="breadcrumb-area bg-overlay-luxora"
        style={{
          backgroundImage: 'url("' + publicUrl + 'assets/img/other/7.png")',
          position: "relative",
        }}
      >
        
        <div 
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "linear-gradient(to right, rgba(212, 200, 168, 0.85), rgba(247, 246, 241, 0.85))",
            zIndex: 1
          }}
        ></div>
        
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="breadcrumb-inner">
            <div className="section-title text-center">
              <h2 
                className="page-title" 
                style={{ 
                  color: "#333333", 
                  fontWeight: "600", 
                  position: "relative",
                  display: "inline-block",
                  paddingBottom: "15px"
                }}
              >
                {HeaderTitle}
                <span 
                  style={{ 
                    position: "absolute", 
                    bottom: 0, 
                    left: "50%", 
                    transform: "translateX(-50%)", 
                    width: "80px", 
                    height: "3px", 
                    background: "#B8A88A" 
                  }}
                ></span>
              </h2>
              <ul 
                className="page-list" 
                style={{ 
                  display: "flex", 
                  justifyContent: "center", 
                  padding: 0, 
                  margin: "15px 0 0", 
                  listStyle: "none" 
                }}
              >
                <li style={{ color: "#333333", display: "inline-flex", alignItems: "center" }}>
                  <Link to="/" style={{ color: "#333333" }}>Home</Link>
                  <span style={{ margin: "0 10px", color: "#B8A88A" }}>/</span>
                </li>
                <li style={{ color: "#333333" }}>{Subheader}</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Page_header;