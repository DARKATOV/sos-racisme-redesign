// ---------- CSS ------------ 
import "../App.css";
import "../styles/ContactModal.css";
import "../styles/PopUp.css";
import "../styles/ParticipatesModal.css"
import "../styles/CollaborateModal.css"

// ---------- COMPONENTS ------------
import ContactUsBtn from "./ContactUsBtn";
import ContactModal from "./ContactModal";
import ParticipatesBtn from "./ParticipatesBtn";
import ParticipatesModal from "./ParticipatesModal";
import CollaborateBtn from "./CollaborateBtn"
import CollaborateModal from "./CollaborateModal"
import React, {useState} from "react";


function App() {
  const [isOpenContact, setIsOpenContact] = useState(false);
  const [isOpenParticipates, setIsOpenParticipates] = useState(false);
  const [isOpenCollaborate, setIsOpenCollaborate] = useState(false);

  return (
    <div>
      <ContactModal className="contact-modal" open={isOpenContact} onClose={() => setIsOpenContact(false)} />
      <ParticipatesModal className="contact-modal" open={isOpenParticipates} onClose={() => setIsOpenParticipates(false)} />
      <CollaborateModal className="contact-modal" open={isOpenCollaborate} onClose={() => setIsOpenCollaborate(false)} />

      <div className="pop-up-container">
        <ContactUsBtn open={() => setIsOpenContact(true)}/>
        <ParticipatesBtn open={() => setIsOpenParticipates(true)}/>
        <CollaborateBtn open={() => setIsOpenCollaborate(true)}/>
      </div>
    </div>
  );
}

export default App;
