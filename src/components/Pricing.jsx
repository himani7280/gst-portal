import React from 'react'

const Pricing = () => {
  return (
  <div className="pt-0" data-wow-delay="0.1s" style={{ display: "none" }}>
  <div className="container py-5">
    <div
      className="section-title text-center position-relative pb-3 mb-5 mx-auto"
      style={{ maxWidth: 600 }}
    >
      <h2 className="mb-0">Pricing Plans</h2>
      <br />
      <h5 className="fw-bold text-primary text-uppercase">
        We are Offering Competitive Prices for Our Clients
      </h5>
    </div>
    <div className="row g-0">
      <div className="col-lg-4 wow slideInUp" data-wow-delay="0.3s">
        <div className="bg-light rounded">
          <div className="border-bottom py-4 px-5 mb-4">
            <h4 className="text-primary mb-1">Basic Plan</h4>
            <small className="text-uppercase">For Small Size Business</small>
          </div>
          <div className="p-5 pt-0">
            <h2 className="display-5 mb-3">
              <small
                className="align-top"
                style={{ fontSize: 22, lineHeight: 45 }}
              >
                ₹
              </small>
              1999.00
              <small
                className="align-bottom"
                style={{ fontSize: 16, lineHeight: 40 }}
              >
                / Year
              </small>
            </h2>
            <div className="d-flex justify-content-between mb-3">
              <span>Firm Reg.</span>
              <i className="fa fa-check text-primary pt-1" />
            </div>
            <div className="d-flex justify-content-between mb-3">
              <span>Trade license</span>
              <i className="fa fa-check text-primary pt-1" />
            </div>
            <div className="d-flex justify-content-between mb-3">
              <span>Fssai License</span>
              <i className="fa fa-times text-danger pt-1" />
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span>OPC Registration</span>
              <i className="fa fa-times text-danger pt-1" />
            </div>
            <a href="#" className="btn btn-primary py-2 px-4 mt-4">
              Order Now
            </a>
          </div>
        </div>
      </div>
      <div className="col-lg-4 wow slideInUp" data-wow-delay="0.3s">
        <div
          className="bg-white rounded shadow position-relative"
          style={{ zIndex: 1 }}
        >
          <div className="border-bottom py-4 px-5 mb-4">
            <h4 className="text-primary mb-1">Standard Plan</h4>
            <small className="text-uppercase">For Medium Size Business</small>
          </div>
          <div className="p-5 pt-0">
            <h2 className="display-5 mb-3">
              <small
                className="align-top"
                style={{ fontSize: 22, lineHeight: 45 }}
              >
                ₹
              </small>
              4999.00
              <small
                className="align-bottom"
                style={{ fontSize: 16, lineHeight: 40 }}
              >
                / Year
              </small>
            </h2>
            <div className="d-flex justify-content-between mb-3">
              <span>Firm Reg.</span>
              <i className="fa fa-check text-primary pt-1" />
            </div>
            <div className="d-flex justify-content-between mb-3">
              <span>Trade license</span>
              <i className="fa fa-check text-primary pt-1" />
            </div>
            <div className="d-flex justify-content-between mb-3">
              <span>Fssai License</span>
              <i className="fa fa-check text-primary pt-1" />
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span>OPC Registration</span>
              <i className="fa fa-times text-danger pt-1" />
            </div>
            <a href="#" className="btn btn-primary py-2 px-4 mt-4">
              Order Now
            </a>
          </div>
        </div>
      </div>
      <div className="col-lg-4 wow slideInUp" data-wow-delay="0.3s">
        <div className="bg-light rounded">
          <div className="border-bottom py-4 px-5 mb-4">
            <h4 className="text-primary mb-1">Advanced Plan</h4>
            <small className="text-uppercase">For Large Size Business</small>
          </div>
          <div className="p-5 pt-0">
            <h2 className="display-5 mb-3">
              <small
                className="align-top"
                style={{ fontSize: 22, lineHeight: 45 }}
              >
                ₹
              </small>
              9999.00
              <small
                className="align-bottom"
                style={{ fontSize: 16, lineHeight: 40 }}
              >
                / Year
              </small>
            </h2>
            <div className="d-flex justify-content-between mb-3">
              <span>Firm Reg.</span>
              <i className="fa fa-check text-primary pt-1" />
            </div>
            <div className="d-flex justify-content-between mb-3">
              <span>Trade license</span>
              <i className="fa fa-check text-primary pt-1" />
            </div>
            <div className="d-flex justify-content-between mb-3">
              <span>Fssai License</span>
              <i className="fa fa-check text-primary pt-1" />
            </div>
            <div className="d-flex justify-content-between mb-2">
              <span>OPC Registration</span>
              <i className="fa fa-check text-primary pt-1" />
            </div>
            <a href="#" className="btn btn-primary py-2 px-4 mt-4">
              Order Now
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default Pricing
