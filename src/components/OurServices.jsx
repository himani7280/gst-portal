import React from 'react'

const OurServices = () => {
  return (
    <div className="container-fluid  wow fadeInUp" data-wow-delay="0.1s">
  <div className="container py-5 pb-0">
    <div className="section-title text-center position-relative pb-3 mb-5 mx-auto">
      <h1 className="mb-0">Our Services</h1>
      <br />
      <h5 className="fw-bold text-primary text-uppercase">
        India's largest Legal service platform for your business
      </h5>
    </div>
    <div className="row g-5">
      <div className="col-lg-4 col-md-6 wow zoomIn" data-wow-delay="0.3s">
        <div className="service-item bg-light rounded box_border d-flex flex-column align-items-center justify-content-center text-center">
          <div className="service-icon">
            <img
              src="https://www.legalraasta.com/img/fssai.webp"
              loading="lazy"
              alt="fssai"
              width="100px"
              height="80px"
              className="rounded-2"
            />
          </div>
          <h4 className="mb-3">FSSAI License</h4>
          <p className="m-0">
            {" "}
            Starting At Rs. 5,999 Onwards Ideal for entrepreneur who want to
            Start Food Business with Fssai License
          </p>
          <a className="btn btn-lg btn-primary rounded" href="/fssai-license/">
            <i className="fa fa-light fa-arrow-right" />
          </a>
        </div>
      </div>
      <div className="col-lg-4 col-md-6 wow zoomIn" data-wow-delay="0.6s">
        <div className="service-item bg-light rounded box_border d-flex flex-column align-items-center justify-content-center text-center">
          <div className="service-icon">
            <img
              src="https://www.legalraasta.com/img/OPCRegistration.webp"
              loading="lazy"
              alt="OPC Registration"
              width="100px"
              height="80px"
              className="rounded-2"
            />
          </div>
          <h4 className="mb-3">OPC Registration</h4>
          <p className="m-0">
            Starting At Rs. 2,999 Onwards Ideal for entrepreneur who have alone
            started a venture
          </p>
          <a
            className="btn btn-lg btn-primary rounded"
            href="/opc-registration/"
          >
            <i className="fa fa-light fa-arrow-right" />
          </a>
        </div>
      </div>
      <div className="col-lg-4 col-md-6 wow zoomIn" data-wow-delay="0.9s">
        <div className="service-item bg-light rounded box_border d-flex flex-column align-items-center justify-content-center text-center">
          <div className="service-icon">
            <img
              src="https://www.legalraasta.com/img/PrivateCompanyRegistration.webp"
              loading="lazy"
              alt="Private Company Registration"
              width="100px"
              height="80px"
              className="rounded-2"
            />
          </div>
          <h4 className="mb-3">Private Firm Reg.</h4>
          <p className="m-0">
            {" "}
            Starting At Rs. 3,999 Onwards Ideal for entrepreneur For start
            Private Company
          </p>
          <a
            className="btn btn-lg btn-primary rounded"
            href="/private-limited-company-registration/"
          >
            <i className="fa fa-light fa-arrow-right" />
          </a>
        </div>
      </div>
      <div className="col-lg-4 col-md-6 wow zoomIn" data-wow-delay="0.3s">
        <div className="service-item bg-light rounded box_border d-flex flex-column align-items-center justify-content-center text-center">
          <div className="service-icon">
            <img
              src="https://www.legalraasta.com/img/GSTRegistration.webp"
              loading="lazy"
              alt="GST Registration"
              width="100px"
              height="80px"
              className="rounded-2"
            />
          </div>
          <h4 className="mb-3">GST Registration</h4>
          <p className="m-0">
            Starting At Rs. 1,999 Onwards GST is a tax registration mandatory
            for all businesses in India
          </p>
          <a
            className="btn btn-lg btn-primary rounded"
            href="/gst-registration/"
          >
            <i className="fa fa-light fa-arrow-right" />
          </a>
        </div>
      </div>
      <div className="col-lg-4 col-md-6 wow zoomIn" data-wow-delay="0.6s">
        <div className="service-item bg-light rounded box_border d-flex flex-column align-items-center justify-content-center text-center">
          <div className="service-icon">
            <img
              src="https://www.legalraasta.com/img/TrademarkRegistration.webp"
              loading="lazy"
              alt="Trademark Registration"
              width="100px"
              height="80px"
              className="rounded-2"
            />
          </div>
          <h4 className="mb-3">Trademark Registration</h4>
          <p className="m-0">
            Starting At: Rs. 1,499 + Govt. Fees.File trademark to protect your
            brand name / logo
          </p>
          <a
            className="btn btn-lg btn-primary rounded"
            href="/trademark-registration/"
          >
            <i className="fa fa-light fa-arrow-right" />
          </a>
        </div>
      </div>
      <div className="col-lg-4 col-md-6 wow zoomIn" data-wow-delay="0.9s">
        <div className="position-relative bg-primary rounded box_border_one h-100 d-flex flex-column align-items-center justify-content-center text-center p-5">
          <h3 className="text-white mb-3">Call Us For Quote</h3>
          <p className="text-white  mb-3">
            We can serve our clients more efficiently thanks to cutting-edge
            practise technology.
            <strong className="fs-4">Connect with us</strong>
          </p>
          <a href="tel:+918750048585">
            <h2 className="text-white mb-0">+918750048585</h2>
          </a>
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default OurServices
