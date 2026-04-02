import React from 'react'

const Features = () => {
  return (
   <div className="container-fluid wow fadeInUp" data-wow-delay="0.1s">
  <div className="container py-5 pb-0">
    <div
      className="section-title text-center position-relative pb-3 mb-5 mx-auto"
      style={{ maxWidth: 600 }}
    >
      <h2 className="mb-0">Why Choose Us</h2>
      <br />
      <h5 className="fw-bold text-primary text-uppercase">
        We Are Here to Grow Your Business Exponentially
      </h5>
    </div>
    <div className="row g-5">
      <div className="col-lg-4">
        <div className="row g-5">
          <div className="col-12 wow zoomIn" data-wow-delay="0.2s">
            <div
              className="bg-primary rounded d-flex align-items-center justify-content-center mb-3"
              style={{ width: 60, height: 60 }}
            >
              <img
                src="https://www.legalraasta.com/img/client%20(1).webp"
                alt="CLIENT-FOCUSED SOLUTIONS"
                loading="lazy"
                width="60px"
                height="60px"
                className="rounded"
              />
            </div>
            <h4>CLIENT-FOCUSED SOLUTIONS</h4>
            <p className="mb-0">
              Our firm is focused on meeting our clients' needs for a
              high-quality service model that is also cost-effective. Our team
              is focused on achieving the desired results with each
              representation. . We accomplished this by aligning our culture,
              structure, and processes around a single goal:{" "}
              <strong>CLIENT SATISFACTION</strong>
            </p>
          </div>
          <div className="col-12 wow zoomIn" data-wow-delay="0.6s">
            <div
              className="bg-primary rounded d-flex align-items-center justify-content-center mb-3"
              style={{ width: 60, height: 60 }}
            >
              <img
                src="https://www.legalraasta.com/img/flex.webp"
                alt="FLEXIBLE, VALUES DRIVEN APPROACH"
                width="60px"
                loading="lazy"
                height="60px"
                className="rounded"
              />
            </div>
            <h4>FLEXIBLE, VALUES DRIVEN APPROACH</h4>
            <p className="mb-0">
              With the combined experience of our team, we successfully give
              clients the focus and dedication they demand and deserve. By
              collaborating and planning with our clients to address their
              requirements and goals, we aim to give a value-driven approach to
              each case.
            </p>
          </div>
        </div>
      </div>
      <div
        className="col-lg-4  wow zoomIn"
        data-wow-delay="0.9s"
        style={{ minHeight: 350 }}
      >
        <div className="position-relative h-100">
          <img
            className="position-absolute w-100 h-100 rounded wow zoomIn"
            id="positon_point"
            loading="lazy"
            data-wow-delay="0.1s"
            src="https://www.legalraasta.com/img/person-holding-tablet.webp"
            style={{ objectFit: "cover" }}
            alt="holding tablet"
          />
        </div>
      </div>
      <div className="col-lg-4">
        <div className="row g-5">
          <div className="col-12 wow zoomIn" data-wow-delay="0.4s">
            <div
              className="bg-primary rounded d-flex align-items-center justify-content-center mb-3"
              style={{ width: 60, height: 60 }}
            >
              <img
                src="https://www.legalraasta.com/img/Beyond.webp"
                alt="Beyond"
                width="60px"
                loading="lazy"
                height="60px"
                className="rounded"
              />
            </div>
            <h4>BEYOND THE BILLABLE HOUR</h4>
            <p className="mb-0">
              We have a radical plan to eliminate the billable hour! . We
              provide unique pricing options that place a premium on the value
              of what we can accomplish rather than the cost of sending an email
              or making a phone call.
            </p>
          </div>
          <div className="col-12 wow zoomIn" data-wow-delay="0.8s">
            <div
              className="bg-primary rounded d-flex align-items-center justify-content-center mb-3"
              style={{ width: 60, height: 60 }}
            >
              <img
                src="https://www.legalraasta.com/img/tailored.webp"
                alt="tailored"
                width="60px"
                loading="lazy"
                height="60px"
                className="rounded"
              />
            </div>
            <h4>REPRESENTATION TAILORED TO YOUR NEEDS</h4>
            <p className="mb-0">
              {" "}
              We do this by giving each case the time and consideration it
              deserves as we examine it individually. Then, we adjust our
              offerings to the client's demands. We always focus on efficiency
              and cost-effectiveness while providing high-quality,
              comprehensive, and innovative services.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

  )
}

export default Features
