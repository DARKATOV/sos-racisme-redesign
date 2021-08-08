// ---------- CSS ------------ 
import "../App.css";
import "./css/ContactModal.css";
import "./css/PopUp.css";
import "./css/ParticipatesModal.css";
import "./css/CollaborateModal.css";
import "./Associa´t Modal/AssociatModal.css";
import "./Butlletí/ButlletiModal.css";

// ---------- COMPONENTS ------------
import ButlletiBtn from "./Butlletí/ButlletiBtn";
import ButlletiModal from "./Butlletí/ButlletiModal";
import AssociatBtn from "./Associa´t Modal/AssociatBtn";
import AssociatModal from "./Associa´t Modal/AssociatModal";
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
  const [isOpenAssociat, setIsOpenAssociat] = useState(false);
  const [IsOpenButlleti, setIsOpenButlleti] = useState(false); 

  return (

    <div>
      <ContactModal className="contact-modal" open={isOpenContact} onClose={() => setIsOpenContact(false)} onSubmit={contactRequest} />
      <ParticipatesModal className="participate-modal" open={isOpenParticipates} onClose={() => setIsOpenParticipates(false)} onSubmit={participaRequest} />
      <CollaborateModal className="collaborate-modal" open={isOpenCollaborate} onClose={() => setIsOpenCollaborate(false)} />
      <AssociatModal className="associat-modal" open={isOpenAssociat} onClose={() => setIsOpenAssociat(false)} />
      <ButlletiModal className="butlleti-modal" open={IsOpenButlleti} onClose={() => setIsOpenButlleti(false)} />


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
        <Link to="/associat">
        <AssociatBtn open={() => setIsOpenAssociat(true)}/>
        </Link>
        <ButlletiBtn open={() => setIsOpenButlleti(true)} />
      </div>
    </div>
  );
}

export default PopUp;
