

import React, { Component } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

class Navbar extends Component {
  constructor(props) {
    super(props);
    this.state = {
      ContactUs: {},
      isAuthenticated: false,
    };
  }

  componentDidMount() {
    axios
      .get("http://localhost:5000/ContactUs/")
      .then((response) => {
        if (response.data) {
          this.setState({ ContactUs: response.data });
        }
      })
      .catch((error) => {
        console.log(error);
      });

    const auth = localStorage.getItem("isAuthenticated");
    this.setState({ isAuthenticated: auth === "true" });
  }

  render() {
    let publicUrl = process.env.PUBLIC_URL + "/";
    const { ContactUs, isAuthenticated } = this.state;

    const authButton = isAuthenticated ? (
      <Link
        className="btn"
        to="/add-property"
        style={{
          backgroundColor: "#D4C8A8",
          color: "#333333",
          border: "none",
          transition: "background-color 0.3s",
        }}
        onMouseOver={(e) =>
          (e.currentTarget.style.backgroundColor = "#C0B283")
        }
        onMouseOut={(e) =>
          (e.currentTarget.style.backgroundColor = "#D4C8A8")
        }
      >
        <span className="btn-icon">
          <i className="fa fa-plus" />
        </span>{" "}
        <span className="btn-text">SUBMIT PROPERTY</span>
      </Link>
    ) : (
      <Link
        className="btn"
        to="/sign-in"
        style={{
          backgroundColor: "#D4C8A8",
          color: "#333333",
          border: "none",
          transition: "background-color 0.3s",
        }}
        onMouseOver={(e) =>
          (e.currentTarget.style.backgroundColor = "#C0B283")
        }
        onMouseOut={(e) =>
          (e.currentTarget.style.backgroundColor = "#D4C8A8")
        }
      >
        <span className="btn-icon">
          <i className="fa fa-user" />
        </span>{" "}
        <span className="btn-text">SIGN IN</span>
      </Link>
    );

    return (
      <div className="navbar-area navbar-area-luxora">
        {/* TOPBAR */}
        <div className="navbar-top" style={{ backgroundColor: "whitesmoke" }}>
          <div className="container">
            <div className="row">
              <div className="col-lg-8 text-lg-left text-center">
                <ul>
                  <li>
                    <p style={{ color: "#333333" }}>
                      <img
                        src={publicUrl + "assets/img/icon/location.png"}
                        alt="img"
                      />{" "}
                      {ContactUs.location}
                    </p>
                  </li>
                  <li>
                    <p style={{ color: "#333333" }}>
                      <img
                        src={publicUrl + "assets/img/icon/phone.png"}
                        alt="img"
                      />{" "}
                      {ContactUs.phoneNumber1}
                    </p>
                  </li>
                  <li>
                    <p style={{ color: "#333333" }}>
                      <img
                        src={publicUrl + "assets/img/icon/envelope.png"}
                        alt="img"
                      />{" "}
                      {ContactUs.email}
                    </p>
                  </li>
                </ul>
              </div>
              <div className="col-lg-4">
                <ul className="topbar-right text-lg-right text-center">
                  <li>
                    <Link to="/sign-in" style={{ color: "#333333" }}>
                      Login
                    </Link>
                  </li>
                  <li className="social-area">
                    <a
                      href={ContactUs.facebook}
                      style={{ color: "#B8A88A" }}
                    >
                      <i className="fab fa-facebook-f" />
                    </a>
                    <a
                      href={ContactUs.twitter}
                      style={{ color: "#B8A88A" }}
                    >
                      <i className="fab fa-twitter" />
                    </a>
                    <a
                      href={ContactUs.instagram}
                      style={{ color: "#B8A88A" }}
                    >
                      <i className="fab fa-instagram" />
                    </a>
                    <a
                      href={ContactUs.skype}
                      style={{ color: "#B8A88A" }}
                    >
                      <i className="fab fa-skype" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* NAVBAR */}
        <nav
          className="navbar navbar-expand-lg"
          style={{
            backgroundColor: "#ffffff",
            boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          }}
        >
          <div className="container nav-container">
            <div className="responsive-mobile-menu">
              <button
                className="menu toggle-btn d-block d-lg-none"
                data-target="#dkt_main_menu"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="icon-left" />
                <span className="icon-right" />
              </button>
            </div>
            <div className="logo">
              <Link to="/">
                <img
                  src={publicUrl + "assets/img/LOGO LUXORA.png"}
                  alt="logo"
                  style={{ maxWidth: "150px", height: "auto" }}
                />
              </Link>
            </div>

            <div className="collapse navbar-collapse" id="dkt_main_menu">
              <ul className="navbar-nav menu-open text-center">
                <li>
                  <Link to="/" style={{ color: "#333333" }}>
                    Home
                  </Link>
                </li>
                <li className="menu-item-has-children current-menu-item">
                  <a href="#" style={{ color: "#333333" }}>Property</a>
                  <ul className="sub-menu" style={{ backgroundColor: "#F7F6F1" }}>
                    <li>
                      <Link to="/property-for-sale" style={{ color: "#333333" }}>
                        Property For Sale
                      </Link>
                    </li>
                  </ul>
                </li>
                <li className="menu-item-has-children current-menu-item">
                  <a href="#" style={{ color: "#333333" }}>Pages</a>
                  <ul className="sub-menu" style={{ backgroundColor: "#F7F6F1" }}>
                    <li>
                      <Link to="/sign-in" style={{ color: "#333333" }}>Sign In</Link>
                    </li>
                    <li>
                      <Link to="/add-property" style={{ color: "#333333" }}>Add Property</Link>
                    </li>
                  </ul>
                </li>
                <li>
                  <Link to="/contact" style={{ color: "#333333" }}>
                    Contact
                  </Link>
                </li>
                <li>
                  <Link to="/gallery" style={{ color: "#333333" }}>
                    Gallery
                  </Link>
                </li>
              </ul>
            </div>

            <div className="nav-right-part nav-right-part-desktop">
              <ul>
                <li>
                  <a className="search" href="#" style={{ color: "#333333" }}>
                    <i className="fa fa-search" />
                  </a>
                </li>
                <li>{authButton}</li>
              </ul>
            </div>
          </div>
        </nav>
      </div>
    );
  }
}

export default Navbar;
