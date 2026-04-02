import React from 'react'

const Quote = () => {
  return (
    <div>
      <div className="pt-0 " data-wow-delay="0.1s">
  <div className="container py-5 pb-0">
    <div className="row g-5 align-items-center">
      <div className="col-lg-7">
        <div className="section-title position-relative pb-3 mb-3">
          <h2 className="mb-0" id="Quote_form">
            Request A Quote
          </h2>
          <br />
          <h5 className="fw-bold text-primary text-uppercase">
            Schedule Your Initial Consultation Today
          </h5>
        </div>
        <div className="row gx-3">
          <div className="col-sm-6 wow zoomIn" data-wow-delay="0.2s">
            <h5 className="mb-4">
              <i className="fa fa-reply text-primary me-3" />
              Reply within 24 hours
            </h5>
          </div>
          <div className="col-sm-6 wow zoomIn" data-wow-delay="0.4s">
            <h5 className="mb-4">
              <i className="fa fa-phone text-primary me-3" />
              24 hrs telephone support
            </h5>
          </div>
        </div>
        <p className="mb-4">
          LegalRaasta was founded on the principle that sophisticated legal and
          taxation services should be simple, modern, and inexpensive. We can
          serve our clients more efficiently thanks to cutting-edge practise
          technology. We prioritise our clients and achieve fantastic
          results.Experience how everything can be done better
        </p>
        <div
          className="d-flex align-items-center mt-2 wow zoomIn"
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
      </div>
      <div className="col-lg-5">
        <div
          className="bg-primary rounded h-100 d-flex align-items-center p-5 wow zoomIn"
          data-wow-delay="0.9s"
        >
          <div id="lead_form">
            <form
              action="/custom_form.php"
              className="d-flex justify-content-center "
              id="lead_form"
              onsubmit="return checkForm(this);"
              method="POST"
            >
              <div className="row g-2 justify-content-center">
                <div className="col-12">
                  <input
                    className="form-control bg-white  "
                    type="name"
                    name="name"
                    id="name"
                    title="Please Enter Your Name"
                    placeholder="Your Name"
                    required=""
                    style={{
                      height: 55,
                      border: "none",
                      borderBottom: "2px solid grey !important"
                    }}
                  />
                </div>
                <div className="col-12">
                  <input
                    className="form-control bg-white "
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Email"
                    pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                    required=""
                    title="Please Correct Email Id"
                    style={{
                      height: 55,
                      border: "none",
                      borderBottom: "2px solid grey !important"
                    }}
                  />
                </div>
                <div className="col-12">
                  <input
                    className="form-control bg-white "
                    type="tel"
                    name="contact"
                    id="contact"
                    placeholder="Mobile Number"
                    maxLength={10}
                    pattern="[6-9]{1}[0-9]{9}"
                    title="Please
                                  Enter 10 Digit Number"
                    style={{
                      height: 55,
                      border: "none",
                      borderBottom: "2px solid grey !important"
                    }}
                    required=""
                  />
                </div>
                <div className="col-12">
                  <input
                    className="form-control bg-white"
                    type="text"
                    name="city"
                    id="city"
                    placeholder="Your City"
                    required=""
                    style={{
                      height: 55,
                      border: "none",
                      borderBottom: "2px solid grey !important"
                    }}
                  />
                </div>
                <div className="col-12">
                  <input
                    className="form-control bg-white"
                    type="text"
                    name="message"
                    id="message"
                    placeholder="Your Message"
                    required=""
                    style={{
                      height: 55,
                      border: "none",
                      borderBottom: "2px solid grey !important"
                    }}
                  />
                </div>
                <div className="col-12">
                  {/* Google reCAPTCHA */}
                  <div
                    className="g-recaptcha"
                    data-sitekey="6LdmmccqAAAAALtokXkcTBlBD6vcS9dEAlY4GAwH"
                    data-callback="onSubmit"
                    required=""
                  />
                  <input
                    type="hidden"
                    name="recaptcha_response"
                    id="recaptchaResponse"
                    required=""
                  />
                </div>
                <input type="hidden" name="title" defaultValue="Home-page-lr" />
                <input type="hidden" name="redirect" defaultValue="/thanks/" />
                <input
                  type="hidden"
                  name="analytics"
                  id="analytics1"
                  defaultValue="https://www.legalraasta.com/"
                />
                <div className="col-lg-6 col-9 pt-4">
                  <button
                    className="btn btn-dark w-100 py-3"
                    name="myButton"
                    type="submit"
                  >
                    Proceed
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>

    </div>
  )
}

export default Quote
