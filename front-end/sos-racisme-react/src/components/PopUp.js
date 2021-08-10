// ---------- CSS ------------ 
import "../App.css";
import "./Contact Modal/ContactModal.css";
import "./css/PopUp.css";
import "./Participate Modal/ParticipatesModal.css";
import "./Collaborate Modal/CollaborateModal.css";
import "./Associa´t Modal/AssociatModal.css";
import "./Butlletí Modal/ButlletiModal.css";

// ---------- COMPONENTS ------------
import ButlletiBtn from "./Butlletí Modal/ButlletiBtn";
import ButlletiModal from "./Butlletí Modal/ButlletiModal";
import AssociatBtn from "./Associa´t Modal/AssociatBtn";
import AssociatModal from "./Associa´t Modal/AssociatModal";
import ContactUsBtn from "./Contact Modal/ContactUsBtn";
import ContactModal from "./Contact Modal/ContactModal";
import ParticipatesBtn from "./Participate Modal/ParticipatesBtn";
import ParticipatesModal from "./Participate Modal/ParticipatesModal";
import CollaborateBtn from "./Collaborate Modal/CollaborateBtn";
import CollaborateModal from "./Collaborate Modal/CollaborateModal";
import React, {useState} from "react";



import contactRequest from "./request/contactRequest";
import participaRequest  from "./request/participaRequest";
import asociateRequest from "./request/asociateRequest";
import colaboraRequest from "./request/colaboraRequest";
import boletinRequest from "./request/boletinRequest";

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
      <CollaborateModal className="collaborate-modal" open={isOpenCollaborate} onClose={() => setIsOpenCollaborate(false)} onSubmit={colaboraRequest}/>
      <AssociatModal className="associat-modal" open={isOpenAssociat} onClose={() => setIsOpenAssociat(false)} onSubmit={asociateRequest} />
      <ButlletiModal className="butlleti-modal" open={IsOpenButlleti} onClose={() => setIsOpenButlleti(false)} onSubmit={boletinRequest} />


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
