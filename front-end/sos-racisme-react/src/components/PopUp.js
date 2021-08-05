// ---------- CSS ------------ 
import "../App.css";
import "./css/ContactModal.css";
import "./css/PopUp.css";
import "./css/ParticipatesModal.css"
import "./css/CollaborateModal.css"

// ---------- COMPONENTS ------------
import ContactUsBtn from "./ContactUsBtn";
import ContactModal from "./ContactModal";
import ParticipatesBtn from "./ParticipatesBtn";
import ParticipatesModal from "./ParticipatesModal";
import CollaborateBtn from "./CollaborateBtn"
import CollaborateModal from "./CollaborateModal"
import React, {useState} from "react";

import contactRequest from "./request/contactRequest";
import participaRequest  from "./request/participaRequest";

import {
  // BrowserRouter as Router,
  // Switch,
  // Route,
  Link
} from "react-router-dom";

function PopUp() {
  const [isOpenContact, setIsOpenContact] = useState(false);
  const [isOpenParticipates, setIsOpenParticipates] = useState(false);
  const [isOpenCollaborate, setIsOpenCollaborate] = useState(false);

  

  return (

    <div>
      <ContactModal className="contact-modal" open={isOpenContact} onClose={() => setIsOpenContact(false)} onSubmit={contactRequest} />
      <ParticipatesModal className="contact-modal" open={isOpenParticipates} onClose={() => setIsOpenParticipates(false)} onSubmit={participaRequest} />
      <CollaborateModal className="contact-modal" open={isOpenCollaborate} onClose={() => setIsOpenCollaborate(false)} />


      <div className="pop-up-container">
        <Link to ="/forms/contacte">
        <ContactUsBtn open={() => setIsOpenContact(true)}/>
        </Link>
        <Link to ="/participa">
        <ParticipatesBtn open={() => setIsOpenParticipates(true)}/>
        </Link>
        <Link to ="/fes-un-donatiu">
        <CollaborateBtn open={() => setIsOpenCollaborate(true)}/>
        </Link>
      </div>
    </div>
  );
}

export default PopUp;
