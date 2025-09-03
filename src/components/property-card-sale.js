
import React from "react";
import { Link } from "react-router-dom";

const PropertyCard = (props) => {
  return (
    <div className="col-lg-4 col-md-6 mb-4">
      <div className="card h-100 shadow-sm border-0">
        <img
          src={props.MainImage}
          className="card-img-top"
          alt={props.PropertyTitle}
          style={{ 
            height: "200px", 
            objectFit: "cover",
            borderBottom: "3px solid #D4C8A8"
          }}
        />
        <div className="card-body">
          <h5 className="card-title" style={{ color: "#333333" }}>
            {props.PropertyTitle}
          </h5>
          <p className="card-text text-muted mb-3">{props.PropertyTagline}</p>
          <p className="card-text mb-3">
            <i className="bi bi-geo-alt" style={{ color: "#B8A88A" }}></i> 
            <span style={{ color: "#555555", marginLeft: "5px" }}>
              {props.Address}, {props.City}
            </span>
          </p>
          <div className="d-flex justify-content-between mb-3">
            <span className="badge" style={{ backgroundColor: "#F7F6F1", color: "#333333" }}>
              <i className="bi bi-door-closed" style={{ color: "#B8A88A" }}></i>
              {props.Bedrooms} Chambres
            </span>
            <span className="badge" style={{ backgroundColor: "#F7F6F1", color: "#333333" }}>
              <i className="bi bi-bucket" style={{ color: "#B8A88A" }}></i>
              {props.Bathrooms} SDB
            </span>
            <span className="badge" style={{ backgroundColor: "#F7F6F1", color: "#333333" }}>
              <i className="bi bi-rulers" style={{ color: "#B8A88A" }}></i>
              {props.AreaSqFt}m²
            </span>
          </div>
          <h4 style={{ color: "#B8A88A" }}>
            {props.Price.toLocaleString()} DH
          </h4>
        </div>
        <div className="card-footer bg-transparent border-top-0">
          <Link
            to={{
              pathname: `/property-details-sale/${props.PropertyId}`,
              state: { propertyData: props }
            }}
            className="btn w-100"
            style={{ 
              backgroundColor: "#D4C8A8", 
              color: "#333333",
              transition: "all 0.3s"
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = "#B8A88A";
              e.currentTarget.style.color = "#FFFFFF";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = "#D4C8A8";
              e.currentTarget.style.color = "#333333";
            }}
          >
            Voir détails
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;