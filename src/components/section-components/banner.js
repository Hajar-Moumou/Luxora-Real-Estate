// import React, { Component } from "react";
// import { Link } from "react-router-dom";
// class Banner extends Component {
//   render() {
//     let publicUrl = process.env.PUBLIC_URL + "/";

//     return (
//       <div
//         className="banner-area banner-area-1 banner-area-bg"
//         style={{ background: "url(" + publicUrl + "assets/img/banner/1.png)" }}
//       >
//         <div className="container">
//           <div className="banner-area-inner">
//             <div className="row justify-content-center">
//               <div className="col-lg-8">
//                 <div className="banner-inner text-center">
//                   <p className="beforeline">
//                   Where Prestige Meets Comfort
//                   </p>
//                   <div className="line" />
//                   <h2>The Best Way To Find Your Perfect Home</h2>
//                 </div>
//               </div>
//               <div className="col-lg-8 mt-4">
//                 <form className="main-search-inner">
//                   <div className="row custom-gutters-10">
//                     <div className="col-md-3">
//                       <div className="single-select-inner">
//                         <select defaultValue={0}>
//                           <option value={0}>Loctaion</option>
//                           <option value={1}>Lahore</option>
//                           <option value={2}>Islamabad</option>
//                           <option value={3}>Multan</option>
//                         </select>
//                       </div>
//                     </div>
//                     <div className="col-md-3">
//                       <div className="single-select-inner">
//                         <select defaultValue={0}>
//                           <option value={0}>Property</option>
//                           <option value={1}>Apartments</option>
//                           <option value={2}>Commercial</option>
//                           <option value={3}>Villas</option>
//                         </select>
//                       </div>
//                     </div>
//                     <div className="col-md-3">
//                       <div className="single-select-inner">
//                         <select defaultValue={0}>
//                           <option value={0}>Price</option>
//                           <option value={1}>Rs.(0.5-1.0) Crore</option>
//                           <option value={2}>Rs.(1.0-2.0) Crore</option>
//                           <option value={3}>Rs.(2.0-5.0) Crore</option>
//                         </select>
//                       </div>
//                     </div>
//                     <div className="col-md-3">
//                       <Link
//                         className="btn btn-base w-100"
//                         to="/property-for-sale"
//                       >
//                         <i className="fa fa-search mr-1" /> Search
//                       </Link>
//                     </div>
//                   </div>
//                 </form>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }
// }

// export default Banner;




import React, { Component } from "react";
import { Link } from "react-router-dom";

class Banner extends Component {
  render() {
    let publicUrl = process.env.PUBLIC_URL + "/";

    return (
      <div
        className="banner-area banner-area-1 banner-area-bg"
        style={{ background: `url(${publicUrl}assets/img/banner/1.png)` }}
      >
        <div className="container">
          <div className="banner-area-inner">
            <div className="row justify-content-center">
              <div className="col-lg-8">
                <div className="banner-inner text-center">
                  <p className="beforeline">Where Prestige Meets Comfort</p>
                  <div className="line" />
                  <h2>The Best Way To Find Your Perfect Home</h2>
                </div>
              </div>
              <div className="col-lg-8 mt-4">
                <form className="main-search-inner">
                  <div className="row custom-gutters-10">
                    {/* Location Select */}
                    <div className="col-md-3">
                      <div className="single-select-inner">
                        <select name="location" defaultValue="">
                          <option value="" disabled>
                            Location
                          </option>
                          <option value="casablanca">Casablanca</option>
                          <option value="marrakech">Marrakech</option>
                          <option value="rabat">Rabat</option>
                          <option value="fes">Fes</option>
                          <option value="tangier">Tangier</option>
                          <option value="agadir">Agadir</option>
                        </select>
                      </div>
                    </div>

                    {/* Property Type Select */}
                    <div className="col-md-3">
                      <div className="single-select-inner">
                        <select name="property" defaultValue="">
                          <option value="" disabled>
                            Property Type
                          </option>
                          <option value="apartments">Apartments</option>
                          <option value="villas">Villas</option>
                          <option value="commercial">Commercial</option>
                          <option value="land">Land</option>
                        </select>
                      </div>
                    </div>

                    {/* Price Range Select (MAD) */}
                    <div className="col-md-3">
                      <div className="single-select-inner">
                        <select name="price" defaultValue="">
                          <option value="" disabled>
                            Price Range (MAD)
                          </option>
                          <option value="500000-1000000">
                            500,000 - 1,000,000 MAD
                          </option>
                          <option value="1000000-2000000">
                            1,000,000 - 2,000,000 MAD
                          </option>
                          <option value="2000000-5000000">
                            2,000,000 - 5,000,000 MAD
                          </option>
                          <option value="5000000-plus">5,000,000+ MAD</option>
                        </select>
                      </div>
                    </div>

                    {/* Search Button */}
                    <div className="col-md-3">
                      <Link className="btn btn-base w-100" to="/property-for-sale">
                        <i className="fa fa-search mr-1" /> Search
                      </Link>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default Banner;
