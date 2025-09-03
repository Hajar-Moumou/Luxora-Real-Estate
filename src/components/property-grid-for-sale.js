



import React, { Component } from "react";
import { Link } from "react-router-dom";
import Navbar from "./global-components/navbar";
import FooterV2 from "./global-components/footer-v2";
import PageHeader from "./global-components/page-header";
import PropertyCard from "./property-card-sale";

class PropertyGridForSale extends Component {
  constructor(props) {
    super(props);
    this.state = {
      SaleProperties: [
        {
            _id: "1",
            PropertyTitle: "Appartement luxueux à Casablanca",
            PropertyTagline: "Vue mer, 3 chambres, emplacement premium",
            Address: "Ain Diab, Corniche",
            City: "Casablanca",
            Price: 2500000,
            MainImage: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6",
            Bedrooms: 3,
            Bathrooms: 2,
            AreaSqFt: 150,
            Owner: "Agence Immobilière Maroc",
            Description: "Magnifique appartement avec vue panoramique sur la mer, situé dans le quartier prestigieux d'Ain Diab. Appartement entièrement rénové avec des matériaux haut de gamme.",
            TypeOfProperty: "Appartement",
            Amenities: ["Climatisation", "Piscine", "Parking", "Ascenseur"]
          },
          {
            _id: "2",
            PropertyTitle: "Résidence moderne à Marrakech",
            PropertyTagline: "Proche Palmeraie, vue atlas",
            Address: "Palmeraie",
            City: "Marrakech",
            Price: 3200000,
            MainImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
            Bedrooms: 4,
            Bathrooms: 3,
            AreaSqFt: 220,
            Owner: "Marrakech Prestige",
            Description: "Superbe résidence dans un quartier calme de la Palmeraie avec vue imprenable sur les montagnes de l'Atlas.",
            TypeOfProperty: "Villa",
            Amenities: ["Jardin", "Piscine", "Parking", "Climatisation"]
          },
          {
            _id: "3",
            PropertyTitle: "Appartement centre ville Rabat",
            PropertyTagline: "Proche tous commerces",
            Address: "Agdal",
            City: "Rabat",
            Price: 1800000,
            MainImage: "https://images.unsplash.com/photo-1493809842364-78817add7ffb",
            Bedrooms: 2,
            Bathrooms: 1,
            AreaSqFt: 90,
            Owner: "Rabat Immobilier",
            Description: "Appartement lumineux et fonctionnel en plein cœur du quartier de l'Agdal, à proximité de toutes les commodités.",
            TypeOfProperty: "Appartement",
            Amenities: ["Ascenseur", "Parking", "Balcon"]
          },
          {
            _id: "4",
            PropertyTitle: "Villa de standing à Tanger",
            PropertyTagline: "Vue détroit, calme absolu",
            Address: "Malabata",
            City: "Tanger",
            Price: 4500000,
            MainImage: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6",
            Bedrooms: 5,
            Bathrooms: 4,
            AreaSqFt: 350,
            Owner: "Tanger Properties",
            Description: "Exceptionnelle villa contemporaine avec vue directe sur le détroit de Gibraltar et accès privé à la mer.",
            TypeOfProperty: "Villa",
            Amenities: ["Piscine", "Jardin", "Parking", "Climatisation"]
          },
          {
            _id: "5",
            PropertyTitle: "Studio meublé Agadir",
            PropertyTagline: "Proche plage, idéal investissement",
            Address: "Nouveau Talborjt",
            City: "Agadir",
            Price: 850000,
            MainImage: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688",
            Bedrooms: 1,
            Bathrooms: 1,
            AreaSqFt: 45,
            Owner: "Agadir Sunshine",
            Description: "Studio entièrement meublé et équipé à deux pas de la plage, idéal pour investissement locatif.",
            TypeOfProperty: "Studio",
            Amenities: ["Meublé", "Climatisation", "Ascenseur"]
          },
          {
            _id: "6",
            PropertyTitle: "Duplex contemporain Casablanca",
            PropertyTagline: "Anfa, standing élevé",
            Address: "Anfa",
            City: "Casablanca",
            Price: 3800000,
            MainImage: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf",
            Bedrooms: 3,
            Bathrooms: 2,
            AreaSqFt: 180,
            Owner: "Casablanca Elite",
            Description: "Duplex contemporain dans un immeuble haut standing du quartier d'Anfa avec services hôteliers.",
            TypeOfProperty: "Duplex",
            Amenities: ["Piscine", "Gym", "Parking", "Climatisation"]
          },
          {
            _id: "7",
            PropertyTitle: "Appartement traditionnel Fès",
            PropertyTagline: "Médina, charme authentique",
            Address: "Fès Médina",
            City: "Fès",
            Price: 1200000,
            MainImage: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750",
            Bedrooms: 2,
            Bathrooms: 1,
            AreaSqFt: 80,
            Owner: "Fès Patrimoine",
            Description: "Authentique riad restauré avec soin dans la médina de Fès, alliant charme traditionnel et confort moderne.",
            TypeOfProperty: "Riad",
            Amenities: ["Patio", "Terrasse", "Climatisation"]
          },
          {
            _id: "8",
            PropertyTitle: "Appartement neuf Essaouira",
            PropertyTagline: "Vue mer, résidence sécurisée",
            Address: "Quartier des Dunes",
            City: "Essaouira",
            Price: 1500000,
            MainImage: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd",
            Bedrooms: 2,
            Bathrooms: 2,
            AreaSqFt: 95,
            Owner: "Essaouira Ocean",
            Description: "Appartement neuf dans résidence sécurisée avec piscine et vue mer à quelques minutes du centre ville.",
            TypeOfProperty: "Appartement",
            Amenities: ["Piscine", "Parking", "Ascenseur"]
          },
          {
            _id: "9",
            PropertyTitle: "Villa avec piscine Marrakech",
            PropertyTagline: "Palmier Golf City, vue golf",
            Address: "Palmier Golf City",
            City: "Marrakech",
            Price: 5200000,
            MainImage: "https://images.unsplash.com/photo-1605146769289-440113cc3d00",
            Bedrooms: 5,
            Bathrooms: 4,
            AreaSqFt: 380,
            Owner: "Marrakech Golf Properties",
            Description: "Superbe villa contemporaine avec piscine et vue directe sur le golf dans le quartier résidentiel le plus prisé de Marrakech.",
            TypeOfProperty: "Villa",
            Amenities: ["Piscine", "Jardin", "Parking", "Climatisation"]
          },
          {
            _id: "10",
            PropertyTitle: "Appartement standing Rabat",
            PropertyTagline: "Souissi, calme et prestige",
            Address: "Souissi",
            City: "Rabat",
            Price: 2800000,
            MainImage: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
            Bedrooms: 3,
            Bathrooms: 2,
            AreaSqFt: 160,
            Owner: "Rabat Prestige",
            Description: "Appartement haut standing dans le quartier résidentiel de Souissi, à proximité des ambassades et écoles internationales.",
            TypeOfProperty: "Appartement",
            Amenities: ["Parking", "Ascenseur", "Climatisation"]
          }
      ],
      searchTerm: "",
      sortOption: "1"
    };
  }

  handleSearchChange = (e) => {
    this.setState({ searchTerm: e.target.value });
  };

  handleSortChange = (e) => {
    this.setState({ sortOption: e.target.value });
  };

  sortProperties = (properties) => {
    const { sortOption } = this.state;
    const sorted = [...properties];

    switch (sortOption) {
      case "1": return sorted.sort((a, b) => b.Price - a.Price);
      case "2": return sorted.sort((a, b) => a.Price - b.Price);
      case "3": return sorted.sort((a, b) => b.AreaSqFt - a.AreaSqFt);
      case "4": return sorted.sort((a, b) => a.AreaSqFt - b.AreaSqFt);
      default: return sorted;
    }
  };

  filterProperties = (properties) => {
    const { searchTerm } = this.state;
    if (!searchTerm) return properties;

    return properties.filter(
      (property) =>
        property.PropertyTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.Address.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.City.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.PropertyTagline.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  render() {
    const { SaleProperties, searchTerm, sortOption } = this.state;
    const filteredProperties = this.filterProperties(SaleProperties);
    const sortedProperties = this.sortProperties(filteredProperties);

    return (
      <div className="property-grid-page">
        <Navbar />
        
        <PageHeader headertitle="Propriétés à Vendre" />
        
        <div className="property-grid-content pd-top-60 pd-bottom-90">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-12 mb-4">
                <div className="property-search-inner bg-white p-4 rounded shadow-sm">
                  <div className="row align-items-center">
                    <div className="col-md-3 mb-3 mb-md-0">
                      <h5 className="mb-0" style={{ color: "#333333" }}>
                        {sortedProperties.length} Propriétés trouvées
                      </h5>
                    </div>
                    <div className="col-md-6 mb-3 mb-md-0">
                      <div className="search-box">
                        <div className="input-group">
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Rechercher..."
                            value={searchTerm}
                            onChange={this.handleSearchChange}
                            style={{ borderColor: "#D4C8A8" }}
                          />
                          <button 
                            className="btn" 
                            type="button"
                            style={{ backgroundColor: "#D4C8A8", color: "#333333" }}
                          >
                            <i className="bi bi-search"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3">
                      <select
                        className="form-select"
                        value={sortOption}
                        onChange={this.handleSortChange}
                        style={{ borderColor: "#D4C8A8" }}
                      >
                        <option value="1">Prix: Élevé à Bas</option>
                        <option value="2">Prix: Bas à Élevé</option>
                        <option value="3">Surface: Grande à Petite</option>
                        <option value="4">Surface: Petite à Grande</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row">
                {sortedProperties.length > 0 ? (
                  sortedProperties.map((property) => (
                    <PropertyCard
                      key={property._id}
                      {...property}
                      PropertyId={property._id}
                    />
                  ))
                ) : (
                  <div className="col-12 text-center py-5">
                    <h4 style={{ color: "#333333" }}>Aucune propriété trouvée</h4>
                    <p style={{ color: "#555555" }}>Essayez d'ajuster vos critères de recherche</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <FooterV2 />
      </div>
    );
  }
}

export default PropertyGridForSale;