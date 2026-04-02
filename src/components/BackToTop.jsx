import React from "react";

const BackToTop = () => {

  const scrollToTop = () => {
    window.scrollTo({
      top: 600,
      behavior: "smooth",
    });
  };

  return (
    <>
  
    <button
      onClick={scrollToTop}
      className="btn btn-lg btn-primary btn-lg-square rounded back-to-top"
    >
      <i className="fa fa-arrow-up" />
    </button>

       <div className="chat-pop-up-window">
  <button type="button">
    <a
      href="https://api.whatsapp.com/send?phone=919999553769&text=Hi%20LegalRaasta"
      target="_blank"
    >
      <img
        src="https://www.legalraasta.com/img/whatsapp.png"
        alt="Chat on Whatsapp"
      />
    </a>
  </button>
</div>
      </>
  );
};

export default BackToTop;