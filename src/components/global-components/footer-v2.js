

import React, { Component } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

class Footer_v2 extends Component {
  constructor(props) {
    super(props);

    this.state = {
      ContactUs: [],
    };
  }

  componentDidMount() {
    let publicUrl = process.env.PUBLIC_URL + "/";
    const minscript = document.createElement("script");
    minscript.async = true;
    minscript.src = publicUrl + "assets/js/main.js";

    document.body.appendChild(minscript);

    axios
      .get("http://localhost:5000/ContactUs/")
      .then((response) => {
        if (response.data) {
          this.setState({
            ContactUs: response.data,
          });
        }
      })
      .catch((error) => {
        console.log(error);
      });
  }

  render() {
    let publicUrl = process.env.PUBLIC_URL + "/";
    let imgattr = "Footer logo";

    return (
      <footer
        className="footer-area style-luxora mg-top-100 go-top"
        style={{ 
          background: "#F7F6F1",
          borderTop: "1px solid #E8E5DB"
        }}
      >
        <div className="footer-top" style={{ padding: "40px 0" }}>
          <div className="container">
            <div className="row">
              <div className="col-lg-6 col-md-4">
                <a href="/">
                  <img src={publicUrl + "assets/img/LOGO LUXORA.png"} alt="img" style={{ maxWidth: "130px" }} />
                </a>
              </div>
              <div className="col-lg-6 col-md-8 text-md-right mt-3 mt-md-0">
                <ul className="social-area">
                  <li>
                    <a href={this.state.ContactUs.facebook} style={{ color: "black" }}>
                      <i className="fab fa-facebook-f" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a href={this.state.ContactUs.twitter} style={{ color: "black" }}>
                      <i className="fab fa-twitter" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a href={this.state.ContactUs.instagram} style={{ color:"black" }}>
                      <i className="fab fa-instagram" aria-hidden="true" />
                    </a>
                  </li>
                  <li>
                    <a href={this.state.ContactUs.skype} style={{ color: "black" }}>
                      <i className="fab fa-skype" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-middle" style={{ backgroundColor: "#FFFFFF", padding: "50px 0" }}>
          <div className="container">
            <div className="row">
              <div className="col-lg-4 col-md-6">
                <div className="widget widget_about">
                  <h4 className="widget-title" style={{ color: "#333333", borderBottom: "2px solid #D4C8A8", paddingBottom: "10px", display: "inline-block" }}>Contact Us</h4>
                  <div className="details">
                    <p style={{ color: "#555555" }}>
                      <i className="fas fa-map-marker-alt" style={{ color: "#B8A88A" }} />{" "}
                      {this.state.ContactUs.location}
                    </p>
                    <p style={{ color: "#555555" }}>
                      <i className="fas fa-phone-volume" style={{ color: "#B8A88A" }} />{" "}
                      {this.state.ContactUs.phoneNumber1}
                    </p>
                    <p style={{ color: "#555555" }}>
                      <i className="fas fa-envelope" style={{ color: "#B8A88A" }} />{" "}
                      {this.state.ContactUs.email}
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-2 col-md-6">
                <div className="widget widget_nav_menu">
                  <h4 className="widget-title" style={{ color: "#333333", borderBottom: "2px solid #D4C8A8", paddingBottom: "10px", display: "inline-block" }}>Quick Link</h4>
                  <ul>
                    {/* <li>
                      <Link to="/about" style={{ color: "#555555" }}>About Us</Link>
                    </li> */}
                    {/* <li>
                      <Link to="/property" style={{ color: "#555555" }}>Property</Link>
                    </li> */}
                    <li>
                      <Link to="/add-property" style={{ color: "#555555" }}>Add Property</Link>
                    </li>
                    <li>
                      <Link to="/contact" style={{ color: "#555555" }}>Contact Us</Link>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-2 col-md-6">
                <div className="widget widget_nav_menu">
                  <h4 className="widget-title" style={{ color: "#333333", borderBottom: "2px solid #D4C8A8", paddingBottom: "10px", display: "inline-block" }}>Explore</h4>
                  <ul>
                    <li>
                      <Link to="/property-for-sale" style={{ color: "#555555" }}>For Sale Properties</Link>
                    </li>
                    {/* <li>
                      <Link to="/property-for-rent" style={{ color: "#555555" }}>For Rent Properties</Link>
                    </li> */}
                  </ul>
                </div>
              </div>
              {/* <div className="col-lg-4 col-md-6">
                <div className="widget widget-tags go-top">
                  <h4 className="widget-title mb-3" style={{ color: "#333333", borderBottom: "2px solid #D4C8A8", paddingBottom: "10px", display: "inline-block" }}>House Tags</h4>
                  <div className="tagcloud mt-0">
                    <Link to="/" style={{ backgroundColor: "#F7F6F1", color: "#555555", border: "1px solid #D4C8A8" }}>DHA</Link>
                    <Link to="/" style={{ backgroundColor: "#F7F6F1", color: "#555555", border: "1px solid #D4C8A8" }}>Bahria Town</Link>
                    <Link to="/" style={{ backgroundColor: "#F7F6F1", color: "#555555", border: "1px solid #D4C8A8" }}>Lagoons</Link>
                    <Link to="/" style={{ backgroundColor: "#F7F6F1", color: "#555555", border: "1px solid #D4C8A8" }}>Park View Villas</Link>
                    <Link to="/" style={{ backgroundColor: "#F7F6F1", color: "#555555", border: "1px solid #D4C8A8" }}>PCSIR</Link>
                    <Link to="/" style={{ backgroundColor: "#F7F6F1", color: "#555555", border: "1px solid #D4C8A8" }}>Lake City</Link>
                    <Link to="/" style={{ backgroundColor: "#F7F6F1", color: "#555555", border: "1px solid #D4C8A8" }}>Bahria Orchards</Link>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
        <div className="footer-bottom" style={{ backgroundColor: "#D4C8A8", padding: "15px 0" }}>
          <div className="container">
            <div className="row">
              <div className="col-lg-6 align-self-center">
                <p style={{ color: "#333333", margin: "0" }}>© 2025 Luxora. All Rights Reserved</p>
              </div>
              <div className="col-lg-6 text-lg-right">
                <ul>
                  <li>
                    <Link to="/" style={{ color: "#333333" }}>Home</Link>
                  </li>
                  <li>
                    <Link to="/about" style={{ color: "#333333" }}>About</Link>
                  </li>
                  <li>
                    <Link to="/contact" style={{ color: "#333333" }}>Contact</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </footer>
    );
  }
}

export default Footer_v2;