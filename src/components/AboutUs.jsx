import React from 'react'

const AboutUs = () => {
  return (
    <div className="container-fluid py-5 wow">
  <div className="container pt-5">
    <div className="row g-5">
      <div className="col-lg-7">
        <div className="section-title position-relative pb-3 mb-3">
          <h2 className="mb-0">About Us</h2>
          <br />
          <h5 className="fw-bold text-primary text-uppercase">
            We are changing the way people think about getting online Legal
            &amp; Taxation Services
          </h5>
        </div>
        <p className="mb-4">
          LegalRaasta Technologies Private Limited is an online platform that
          can answer all of your legal and tax-related questions. Many
          experienced experts who live there do their utmost to satisfy their
          clientele. We enable millions of customers all over India to launch
          and expand their businesses with the help of professionals.
          Established in 2015, with its headquarters in Delhi and additional
          offices across India. As a business, we make it a priority to assist
          our customers and lead by example. Each member of LegalRaasta
          Technologies Private Limited brings a level of expertise and
          experience invaluable to the longevity and growth of business.
        </p>
        <div className="row g-0 mb-3">
          <div className="col-sm-6 wow zoomIn" data-wow-delay="0.2s">
            <h5 className="mb-3">
              <i className="fa fa-check text-primary me-3" />
              Timely and accurate reporting
            </h5>
            <h5 className="mb-3">
              <i className="fa fa-check text-primary me-3" />
              Adv. Technology in our offices
            </h5>
          </div>
          <div className="col-sm-6 wow zoomIn" data-wow-delay="0.4s">
            <h5 className="mb-3">
              <i className="fa fa-check text-primary me-3" />
              Access to professionals
            </h5>
            <h5 className="mb-3">
              <i className="fa fa-check text-primary me-3" />
              Innovative problems solver
            </h5>
          </div>
        </div>
        <div
          className="d-flex align-items-center mb-4 wow fadeIn"
          data-wow-delay="0.6s"
        >
          <div
            className="bg-primary d-flex align-items-center justify-content-center rounded"
            style={{ width: 60, height: 60 }}
          >
            <i className="fa fa-phone text-white" />
          </div>
          <div className="ps-4">
            <h5 className="mb-2">Call to ask any question</h5>
            <h4 className="text-primary mb-0">+918750048585</h4>
          </div>
        </div>
        <a
          href="#Quote_form"
          className="btn btn-primary py-3 px-5 mt-3 wow zoomIn"
          data-wow-delay="0.9s"
        >
          Request A Quote
        </a>
      </div>
      <div className="col-lg-5" style={{ minHeight: 500 }}>
        <div className="position-relative h-100">
          <img
            className="position-absolute w-100 h-75 rounded wow zoomIn"
            data-wow-delay="0.9s"
            src="https://www.legalraasta.com/img/About-Us.webp"
            loading="lazy"
            style={{ objectFit: "fill" }}
            alt="About Us"
          />
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default AboutUs
