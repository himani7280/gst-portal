import React from 'react'
import connect from "../assets/img/connect.webp";
import slider from "../assets/img/slider-img.webp";
import enterprenure from "../assets/img/enterprenure.webp";

const Home = () => {
  return (
    <div
      id="header-carousel"
      className="carousel slide carousel-fade"
      data-bs-ride="carousel"
      data-bs-interval="2000"
    >
      <div className="carousel-inner">

        <div className="carousel-item active">
          <img className="w-100" src={connect} alt="banner" />
          <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
            <div className="p-3" style={{ maxWidth: 900 }}>
              <h2 className="display-4 text-white">
                PROTECTING YOUR RIGHTS
              </h2>
            </div>
          </div>
        </div>

        <div className="carousel-item">
          <img className="w-100" src={slider} alt="banner" />
          <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
            <div className="p-3" style={{ maxWidth: 900 }}>
              <h2 className="display-4 text-white">
                PROVIDING SOLUTIONS
              </h2>
            </div>
          </div>
        </div>

        <div className="carousel-item">
          <img className="w-100" src={enterprenure} alt="banner" />
          <div className="carousel-caption d-flex flex-column align-items-center justify-content-center">
            <div className="p-3" style={{ maxWidth: 900 }}>
              <h2 className="display-4 text-white">
                KEEPING YOU INFORMED
              </h2>
            </div>
          </div>
        </div>

      </div>

      {/* Controls */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#header-carousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#header-carousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  )
}

export default Home