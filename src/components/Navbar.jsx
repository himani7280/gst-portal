import React from 'react'
import logo from "../assets/img/legaraasta.jpg";
import banner from "../assets/img/connect.webp";

const Navbar = () => {
  return (
    <div>
      <div className="container-fluid position-relative p-0">
  
  <div className="loto">
    <div className="container-fluid bg-dark px-5 d-none d-lg-block cheek1">
      <div className="row gx-0">
        <div className="col-lg-9 text-center text-lg-start mb-2 mb-lg-0">
          <div
            className="d-inline-flex align-items-center"
            style={{ height: 45 }}
          >
            <a href="https://www.google.com/maps/place/Legal+Raasta+Technologies+Private+Limited/@28.699307,77.1170229,16z/data=!4m10!1m2!2m1!1sLegalRaasta+Technologies+Pvt+Ltd!3m6!1s0x390d03c53679bedb:0x3624ba574fcc7425!8m2!3d28.699307!4d77.1239517!15sCiBMZWdhbFJhYXN0YSBUZWNobm9sb2dpZXMgUHZ0IEx0ZCIDiAEBkgEObGVnYWxfc2VydmljZXPgAQA!16s%2Fg%2F11c0xvwdmk">
              <small className="me-3 text-light ">
                <i className="fa fa-map-marker-alt me-2 " />
                252 3rd Floor, Deepali Chowk, Pitampura, New Delhi - 110034
              </small>
            </a>
            <a href="tel:+918750048585">
              <small className="me-3 text-light">
                <i className="fa fa-phone me-2" />
                +918750048585
              </small>
            </a>
            <a href="mailto:contact@legalraasta.com">
              <small className="text-light">
                <i className="fa fa-envelope-open me-2" />
                contact@legalraasta.com
              </small>
            </a>
          </div>
        </div>
        <div className="col-lg-3 text-center text-lg-end">
          <div
            className="d-inline-flex align-items-center"
            style={{ height: 45 }}
          >
            <a
              className="btn btn-sm btn-outline-light alert-primary btn-sm-square rounded-circle me-2"
              target="_blank"
              href="https://in.pinterest.com/legalraasta/"
              aria-label="twitter link"
            >
              <i className="fab fa-pinterest fw-normal" />
            </a>
            <a
              className="btn btn-sm btn-outline-light btn-primary btn-sm-square rounded-circle me-2"
              target="_blank"
              href="https://www.facebook.com/LRaasta/"
              aria-label="facebook"
            >
              <i className="fab fa-facebook-f fw-normal" />
            </a>
            <a
              className="btn btn-sm btn-outline-light btn-primary btn-sm-square rounded-circle me-2"
              target="_blank"
              href="https://x.com/Legal_Raasta"
              aria-label="twitter"
            >
              <i className="fab fa-twitter fw-normal" />
            </a>
            <a
              className="btn btn-sm btn-outline-light  btn-primary btn-sm-square rounded-circle me-2"
              target="_blank"
              href="https://www.linkedin.com/company/legalraasta/mycompany/"
              aria-label="linkedin"
            >
              <i className="fab fa-linkedin-in fw-normal" />
            </a>
            <a
              className="btn btn-sm btn-outline-danger btn-light  btn-sm-square rounded-circle me-2"
              target="_blank"
              href="https://www.instagram.com/legal.raasta/"
              aria-label="instagram"
            >
              <i className="fab fa-instagram fw-normal" />
            </a>
            <a
              className="btn btn-sm btn-outline-danger btn-light  btn-sm-square rounded-circle me-2"
              target="_blank"
              href="https://www.youtube.com/@Legalraasta/"
              aria-label="youtube"
            >
              <i className="fab fa-youtube fw-normal" />
            </a>
          </div>
        </div>
      </div>
    </div>
    {/* Navbar & Carousel Start */}
    <div className="container-fluid position-relative p-0">
      <nav className="navbar navbar-expand-lg navbar-dark px-lg-3  px-2 py-2 py-lg-0 cheek2">
        <a
          href="https://www.legalraasta.com"
          className="navbar-brand p-0 logoachor"
        >
          <img
            src={logo}
            aria-label="Logo"
            className="w-100 logoclass"
            width="250px"
            height="90px"
            style={{ paddingRight: 30 }}
          />
        </a>
        <button
          className="navbar-toggler"
          aria-label="Dropdown Button"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarCollapse"
        >
          <span className="fa fa-bars" />
        </button>
        <div
          className="collapse navbar-collapse"
          style={{ flexWrap: "wrap" }}
          id="navbarCollapse"
        >
          <div className="navbar-nav py-0 d-flex align-items-center">
            <div className="nav-item dropdown">
              <a
                href="#"
                className="nav-link dropdown-toggle ms-lg-0 "
                data-bs-toggle="dropdown"
              >
                Form a Business
              </a>
              <div className="dropdown-menu m-0 customs ">
                <div className="d-flex flex-lg-row flex-column ">
                  <div>
                    <p className="px-5 pt-1 text-decoration-underline text-dark">
                      Popular Entities
                    </p>
                    <a
                      href="/llp-registration/"
                      className="dropdown-item text-wrap "
                    >
                      Limited Liability Partnership (LLP) Registration
                    </a>
                    <a
                      href="/private-limited-company-registration/"
                      className="dropdown-item "
                    >
                      Private Limited Company Registration
                    </a>
                    <a
                      href="/partnership-registration/"
                      className="dropdown-item text-capitalize"
                    >
                      Partnership Registration
                    </a>
                    <a
                      href="/public-limited-company-registration/"
                      className="dropdown-item"
                    >
                      Public Limited Company Registration
                    </a>
                    <a
                      href="/opc-registration/"
                      className="dropdown-item text-wrap"
                    >
                      OPC Registration
                    </a>
                    <a
                      href="/indian-subsidiary-registration/"
                      className="dropdown-item text-capitalize text-wrap"
                    >
                      Indian Subsidiary Registration
                    </a>
                  </div>
                  <div>
                    <p className="px-5 pt-1 text-decoration-underline text-dark">
                      Company conversion
                    </p>
                    <a
                      href="/convert-sole-proprietorship-to-private-limited-company/"
                      className="dropdown-item text-capitalize text-wrap "
                    >
                      Proprietorship to private limited company
                    </a>
                    <a
                      href="/convert-partnership-firm-to-llp/"
                      className="dropdown-item  text-capitalize"
                    >
                      Partnership firm to LLP
                    </a>
                    <a
                      href="/convert-private-limited-to-public-limited/"
                      className="dropdown-item text-capitalize "
                    >
                      private limited to public limited company
                    </a>
                  </div>
                  <div>
                    <p className="px-5 pt-1 text-decoration-underline text-dark">
                      Special Entites
                    </p>
                    <a href="/msme-registration/" className="dropdown-item">
                      MSME Registration{" "}
                    </a>
                    <a
                      href="/section-8-company-registration/"
                      className="dropdown-item text-capitalize text-wrap"
                    >
                      Section 8 Company Registration
                    </a>
                    <a
                      href="/register-nidhi-company/"
                      className="dropdown-item text-capitalize"
                    >
                      Nidhi Company Registration
                    </a>
                    <a
                      href="/indian-subsidiary-registration/"
                      className="dropdown-item text-capitalize text-wrap"
                    >
                      Indian Subsidiary Registration
                    </a>
                    <a
                      href="/microfinance-company-registration/"
                      className="dropdown-item text-capitalize"
                    >
                      microfinance company registration
                    </a>
                    <a
                      href="/nbfc-registration/"
                      className="dropdown-item text-capitalize"
                    >
                      NBFC Registration
                    </a>
                    <a
                      href="/producer-company-registration/"
                      className="dropdown-item text-capitalize"
                    >
                      producer company registration
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="nav-item dropdown">
              <a
                href="#"
                className="nav-link dropdown-toggle"
                data-bs-toggle="dropdown"
              >
                Registration
              </a>
              <div className="dropdown-menu m-0  customs">
                <div className="d-flex flex-lg-row flex-column  text-break">
                  <div>
                    <p className="px-5 pt-1 text-decoration-underline text-dark">
                      Food License
                    </p>
                    <a href="/drug-license/" className="dropdown-item">
                      Drug License
                    </a>
                    <a href="/fssai-license/" className="dropdown-item">
                      FSSAI Food License
                    </a>
                    <a
                      href="/eating-house-license-registration/"
                      className="dropdown-item"
                    >
                      Eating House License Registration
                    </a>
                  </div>
                  <div>
                    <p className="px-5 pt-1 text-decoration-underline text-dark">
                      License
                    </p>
                    <a
                      href="/import-export-code-iec-registration/"
                      className="dropdown-item"
                    >
                      IEC Registration Online
                    </a>
                    <a href="/iso-registration/" className="dropdown-item">
                      ISO Registration
                    </a>
                    <a
                      href="/trade-license/"
                      className="dropdown-item text-capitalize"
                    >
                      Register Trade License
                    </a>
                    <a
                      href="/wpc-registration/"
                      className="dropdown-item text-capitalize"
                    >
                      WPC Registration
                    </a>
                    <a
                      href="/pims-registration/"
                      className="dropdown-item text-capitalize"
                    >
                      PIMS Registration
                    </a>
                    <a
                      href="/sims-registration/"
                      className="dropdown-item text-capitalize"
                    >
                      SIMS Registration
                    </a>
                  </div>
                  <div>
                    <p className="px-5 pt-1 text-decoration-underline text-dark">
                      Others
                    </p>
                    <a
                      href="/digital-signature-dsc/"
                      className="dropdown-item text-capitalize"
                    >
                      Digital Signature(DSC)
                    </a>
                    <a
                      href="/esi-registration/"
                      className="dropdown-item text-capitalize"
                    >
                      ESI Registration
                    </a>
                    <a
                      href="/employees-provident-fund/"
                      className="dropdown-item text-capitalize"
                    >
                      Employees Provident Fund
                    </a>
                    <a
                      href="/professional-tax-registration/"
                      className="dropdown-item text-capitalize"
                    >
                      Professional Tax Registration
                    </a>
                    <a
                      href="/tan-registration/"
                      className="dropdown-item text-capitalize"
                    >
                      TAN Registration
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="nav-item dropdown">
              <a
                href="#"
                className="nav-link dropdown-toggle"
                data-bs-toggle="dropdown"
              >
                Tax
              </a>
              <div className="dropdown-menu m-0 text-break customtranslate">
                <div className="d-flex flex-lg-row flex-column text-break ">
                  <div>
                    <p className="px-5 pt-1 text-decoration-underline text-dark">
                      GST
                    </p>
                    <a href="/gst-registration/" className="dropdown-item">
                      GST Registration
                    </a>
                    <a href="/gst-software/" className="dropdown-item">
                      GST Software
                    </a>
                    <a href="/gst-return/" className="dropdown-item">
                      GST Return Filing Online
                    </a>
                  </div>
                  <div>
                    <p className="px-5 pt-1 text-decoration-underline text-dark">
                      Income Tax
                    </p>
                    <a href="/income-tax-return/" className="dropdown-item">
                      Income Tax Return
                    </a>
                    <a
                      href="/business-income-return/"
                      className="dropdown-item text-capitalize"
                    >
                      Business Income Return
                    </a>
                    <a
                      href="/bulk-return-filing-corporates/"
                      className="dropdown-item text-capitalize"
                    >
                      Bulk Return Filing
                    </a>
                    <a href="/respond-to-tax-notice/" className="dropdown-item">
                      Respond To Tax Notice
                    </a>
                  </div>
                  <div>
                    <p className="px-5 pt-1 text-decoration-underline text-dark">
                      TDS
                    </p>
                    <a href="/tds-return/" className="dropdown-item">
                      TDS Return filling
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="nav-item dropdown">
              <a
                href="#"
                className="nav-link dropdown-toggle"
                data-bs-toggle="dropdown"
              >
                Trademark/Patent
              </a>
              <div className="dropdown-menu m-0 text-break customtranslate">
                <div className="d-flex flex-lg-row flex-column text-break">
                  <div>
                    <p className="px-5 pt-1 text-decoration-underline text-dark">
                      TradeMark
                    </p>
                    <a href="/trademark-opposition/" className="dropdown-item">
                      Trademark Opposition
                    </a>
                    <a href="/trademark-renewal/" className="dropdown-item">
                      Trademark Renewal
                    </a>
                    <a
                      href="/trademark-registration/"
                      className="dropdown-item"
                    >
                      Trademark Registration
                    </a>
                    <a
                      href="/trademark-watch-service/"
                      className="dropdown-item"
                    >
                      Trademark Watch Service
                    </a>
                    <a href="/trademark-objection/" className="dropdown-item">
                      Trademark Objection
                    </a>
                    <a
                      href="/trademark-assignment/"
                      className="dropdown-item text-capitalize"
                    >
                      Trademark Assignment{" "}
                    </a>
                    <a href="/trademark-search/" className="dropdown-item">
                      Trademark Search
                    </a>
                  </div>
                  <div>
                    <p className="px-5 pt-1 text-decoration-underline text-dark">
                      Patent
                    </p>
                    <a href="/patent-registration/" className="dropdown-item">
                      Patent Registration
                    </a>
                    <a href="/provisional-patent/" className="dropdown-item">
                      Provisional Patent
                    </a>
                    <a href="/patent-search/" className="dropdown-item">
                      Patent Search
                    </a>
                  </div>
                  <div>
                    <p className="px-5 pt-1 text-decoration-underline text-dark">
                      CopyRight
                    </p>
                    <a
                      href="/copyright-registration/"
                      className="dropdown-item"
                    >
                      Copyright Registration
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="nav-item dropdown">
              <a
                href="#"
                className="nav-link dropdown-toggle me-3"
                data-bs-toggle="dropdown"
              >
                Compliances
              </a>
              <div className="dropdown-menu m-0 end-0">
                <div className="d-flex flex-lg-row flex-column text-break ">
                  <div style={{ backgroundColor: "#fff" }}>
                    <p className="px-5 pt-1 text-decoration-underline text-dark">
                      Share Update &amp; Record{" "}
                    </p>
                    <a
                      href="/increase-authorized-share-capital/"
                      className="dropdown-item text-capitalize text-wrap"
                    >
                      Authorised Share Capital
                    </a>
                    <a
                      href="/allotment-of-shares/"
                      className="dropdown-item text-capitalize"
                    >
                      Allotment of Shares
                    </a>
                    <a
                      href="/change-in-directors/"
                      className="dropdown-item text-capitalize"
                    >
                      {" "}
                      Change In Directors
                    </a>
                    <a href="/franchise-partner/" className="dropdown-item ">
                      Franchise Business Opportunity
                    </a>
                  </div>
                  <div style={{ backgroundColor: "#fff" }}>
                    <p className="px-5 pt-1 text-decoration-underline text-dark">
                      Compliance Package
                    </p>
                    <a href="/llp-annual-filing/" className="dropdown-item">
                      LLP Annual Filing
                    </a>
                    <a
                      href="/maintenance-of-minutes/"
                      className="dropdown-item text-capitalize "
                    >
                      Maintenance of Minutes
                    </a>
                    <a
                      href="/company-annual-filing/"
                      className="dropdown-item text-capitalize text-wrap"
                    >
                      Company Annual Filing
                    </a>
                    <a
                      href="/accounting-bookkeeping-services/"
                      className="dropdown-item text-capitalize text-wrap"
                    >
                      Accounting Bookkeeping Service
                    </a>
                    <a
                      href="/company-roc-compliance/"
                      className="dropdown-item text-capitalize text-wrap"
                    >
                      ROC Compliance
                    </a>
                    <a
                      href="/proprietorship-firm-registration/"
                      className="dropdown-item text-wrap"
                    >
                      Sole Proprietorship Registration
                    </a>
                    <a href="/buy-nbfc/" className="dropdown-item">
                      BUY NBFC{" "}
                    </a>
                    <a href="/ngo-registration/" className="dropdown-item">
                      NGO Registration{" "}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <a href="/contact-us/" className="btn btn-primary py-2 px-4 main-con">
            Contact Us
          </a>
        </div>
      </nav>
    </div>
  </div>
  
</div>

    </div>
  )
}

export default Navbar
