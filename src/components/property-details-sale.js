
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "./global-components/navbar";
import FooterV2 from "./global-components/footer-v2";

const PropertyDetailsSale = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { propertyData } = location.state || {};

  if (!propertyData) {
    return (
      <div className="container py-5 text-center">
        <h3 className="text-danger mb-3">Propriété non trouvée</h3>
        <button
          onClick={() => navigate(-1)}
          className="btn btn-primary"
        >
          Retour à la liste
        </button>
      </div>
    );
  }

  return (
    <div className="property-details-page">
      <Navbar />
      
      <div className="container py-5">
        <button
          onClick={() => navigate(-1)}
          className="btn btn-outline-secondary mb-4"
        >
          <i className="bi bi-arrow-left me-2"></i>
          Retour
        </button>

        <div className="card border-0 shadow">
          <div className="row g-0">
            <div className="col-lg-7">
              <img
                src={propertyData.MainImage}
                className="img-fluid rounded-start"
                alt={propertyData.PropertyTitle}
                style={{ height: "100%", objectFit: "cover" }}
              />
            </div>
            <div className="col-lg-5">
              <div className="card-body p-4">
                <h1 className="card-title mb-3">{propertyData.PropertyTitle}</h1>
                <p className="lead text-muted mb-4">{propertyData.PropertyTagline}</p>

                <div className="d-flex align-items-center mb-4">
                  <i className="bi bi-geo-alt-fill" style={{ color: "#B8A88A", fontSize: "1.5rem" }}></i>
                  <div>
                    <p className="mb-0" style={{ color: "#555555" }}>{propertyData.Address}</p>
                    <p className="mb-0" style={{ color: "#555555" }}>{propertyData.City}, Maroc</p>
                  </div>
                </div>

                <h2 style={{ color: "#B8A88A" }}>{propertyData.Price.toLocaleString()} DH</h2>

                <div className="property-features d-flex gap-3 mb-4">
                  <span className="badge p-2" style={{ backgroundColor: "#F7F6F1", color: "#333333" }}>
                    <i className="bi bi-door-closed" style={{ color: "#B8A88A" }}></i>
                    {propertyData.Bedrooms} Chambres
                  </span>
                  <span className="badge p-2" style={{ backgroundColor: "#F7F6F1", color: "#333333" }}>
                    <i className="bi bi-bucket" style={{ color: "#B8A88A" }}></i>
                    {propertyData.Bathrooms} SDB
                  </span>
                  <span className="badge p-2" style={{ backgroundColor: "#F7F6F1", color: "#333333" }}>
                    <i className="bi bi-rulers" style={{ color: "#B8A88A" }}></i>
                    {propertyData.AreaSqFt} m²
                  </span>
                </div>

                <div className="mb-4">
                  <h4 className="mb-3" style={{ color: "#333333" }}>Description</h4>
                  <p className="card-text" style={{ color: "#555555" }}>{propertyData.Description}</p>
                </div>

                <div className="mb-4">
                  <h4 className="mb-3" style={{ color: "#333333" }}>Caractéristiques</h4>
                  <div className="row">
                    <div className="col-md-6">
                      <ul className="list-unstyled">
                        <li className="mb-2" style={{ color: "#555555" }}>
                          <strong>Type:</strong> {propertyData.TypeOfProperty}
                        </li>
                        <li className="mb-2" style={{ color: "#555555" }}>
                          <strong>Chambres:</strong> {propertyData.Bedrooms}
                        </li>
                      </ul>
                    </div>
                    <div className="col-md-6">
                      <ul className="list-unstyled">
                        <li className="mb-2" style={{ color: "#555555" }}>
                          <strong>Salles de bain:</strong> {propertyData.Bathrooms}
                        </li>
                        <li className="mb-2" style={{ color: "#555555" }}>
                          <strong>Surface:</strong> {propertyData.AreaSqFt} m²
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="mb-3" style={{ color: "#333333" }}>Équipements</h4>
                  <div className="d-flex flex-wrap gap-2">
                    {propertyData.Amenities.map((amenity, index) => (
                      <span key={index} className="badge" style={{ backgroundColor: "#D4C8A8", color: "#333333" }}>
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                <button 
                  className="btn btn-lg w-100"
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
                  Contacter l'agence
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <FooterV2 />
    </div>
  );
};

export default PropertyDetailsSale;