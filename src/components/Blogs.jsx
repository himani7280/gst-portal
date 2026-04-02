import React from 'react'

const Blogs = () => {
  return (
   <div className="container-fluid py-5">
  <div className="container py-5 pb-0">
    <div
      className="section-title text-center position-relative pb-3 mb-5 mx-auto"
      style={{ maxWidth: 600 }}
    >
      <h2 className="mb-0">Latest Blog</h2>
      <br />
      <h5 className="fw-bold text-primary text-uppercase">
        Read The Latest Articles from Our Blog Post
      </h5>
    </div>
    <div className="row">
      <div className="col-lg-12">
        <ul id="feed">
          <li className="RSScard">
            <div className="post-content">
              <p>
                <strong>Category:</strong> Finance
              </p>
              <h4>
                <a
                  href="https://www.legalraasta.com/blog/new-financial-year-2026-27-rule-changes/"
                  target="_blank"
                >
                  New Financial Year 2026-27: Key Rule Changes Effective from
                  1st April 2026
                </a>
              </h4>
              <p></p>
              <p>
                The dawn of April 1, 2026, marks one of the most transformative
                shifts in Indian economic history. This date marks the end of a
                65-year-old tax regime and the introduction...
              </p>
              <div className="author">
                <p>
                  <strong>Author:</strong> Author: LegalRaasta
                </p>
                <p>
                  <strong>Published on:</strong> 4/1/2026
                </p>
              </div>
            </div>
          </li>
          <li className="RSScard">
            <div className="post-content">
              <p>
                <strong>Category:</strong> Others
              </p>
              <h4>
                <a
                  href="https://www.legalraasta.com/blog/how-to-sell-on-blinkit-complete-guide/"
                  target="_blank"
                >
                  How to Sell on Blinkit in 2026: A Complete Legal &amp;
                  Business Guide for New Sellers
                </a>
              </h4>
              <p></p>
              <p>
                The landscape of retail in India has shifted from traditional
                storefronts to "Quick Commerce" (Q-Commerce) at a lightning-fast
                pace. As we move through 2026, Blinkit remains the dominant
                force in...
              </p>
              <div className="author">
                <p>
                  <strong>Author:</strong> Author: LegalRaasta
                </p>
                <p>
                  <strong>Published on:</strong> 3/30/2026
                </p>
              </div>
            </div>
          </li>
          <li className="RSScard">
            <div className="post-content">
              <p>
                <strong>Category:</strong> ISI Mark
              </p>
              <h4>
                <a
                  href="https://www.legalraasta.com/blog/bis-certification-india-guide/"
                  target="_blank"
                >
                  How to Get BIS Certification in India: Step-by-Step Guide 2026
                </a>
              </h4>
              <p></p>
              <p>
                Quality assurance is no longer easy to find, which is a luxury
                in the ever-busy environment of 2026 in this purely
                industrialized economy, but a requirement of the law. In...
              </p>
              <div className="author">
                <p>
                  <strong>Author:</strong> Author: LegalRaasta
                </p>
                <p>
                  <strong>Published on:</strong> 3/28/2026
                </p>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </div>
    <a
      href="https://www.legalraasta.com/blog/"
      className="btn btn-primary py-3 px-5 mt-3 wow"
    >
      View all Blog
    </a>
  </div>
</div>


  )
}

export default Blogs
