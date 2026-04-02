import React from "react";


const Chatboat = () => {
  return (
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

  );
};

export default Chatboat;