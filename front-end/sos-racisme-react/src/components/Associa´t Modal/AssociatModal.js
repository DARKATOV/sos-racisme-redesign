import React, {useState} from "react";
import ReactDom from "react-dom";

const initialState = {
    nameAndSurname: "",
    DNIorNIE: "",
    email: "",
    city: "",
    phoneNumber: "",
    radioInput: "",
    bankName: "",
    IBAN: ""
};

const AssociatModal = ({open, children, onClose, onSubmit}) => {
    const [associatData, setAssociatData] = useState(initialState);

    const handlerInput = (e) => {
        setAssociatData({
            ...associatData,
            [e.target.name] : e.target.value
        });
    };

    const handlerSubmit = (e) => {
        e.preventDefault();
        setAssociatData(initialState);
        onSubmit(associatData)
        alert("data enviada c;");
    }

    if (!open) {
        return null;
    };
    return ReactDom.createPortal(
        <div className="overlay-styles">
            <div className="associat-modal">

                <h1>Associa't</h1>
                <p>Si vols associar-te a la lluita contra el racisme, omple aquest formulari.
                </p>

                <form 
                    onSubmit={handlerSubmit}
                    className="associat-form">

                    <label>
                        Nom i cognoms: <br/>
                        <input
                            type="text" 
                            name="nameAndSurname" 
                            placeholder="Ingrese su nombre"
                            onChange={handlerInput}
                            value={associatData.nameAndSurname}
                            required
                            /> <br/>
                    </label>
                    <label>
                        DNI/NIE: <br/>
                        <input
                            type="text" 
                            name="DNIorNIE" 
                            placeholder="Ingrese su identificación"
                            onChange={handlerInput}
                            value={associatData.DNIorNIE}
                            required/> <br/>
                    </label>
                    <label>
                        Correu electrònic: <br/>
                        <input
                            type="email" 
                            name="email"
                            placeholder="Ingrese su email"
                            onChange={handlerInput}
                            value={associatData.email}
                            required/> <br/>
                    </label>
                    <label>
                        Població: <br/>
                        <input
                            type="text" 
                            name="city" 
                            placeholder="Ingrese una ciudad"
                            onChange={handlerInput}
                            value={associatData.city}
                            required/> <br/>
                    </label>
                    <label>
                        Telèfon: <br/>
                        <input
                            type="number" 
                            name="phoneNumber"
                            placeholder="Ingrese su número de Teléfono"
                            onChange={handlerInput}
                            value={associatData.phoneNumber}
                            required
                            minLength="9"
                            maxLength="9"/> <br/>
                    </label>
                    <table>
                            <tr>
                                <th id="quota-title-associat">Quota</th>   
                                <th className="title-table-associat">TRIMESTRAL</th> 
                                <th className="title-table-associat">SEMESTRAL</th> 
                                <th className="title-table-associat">ANUAL</th> 
                            </tr>
                            <tr>
                                <td className="quotas-table">Mínima</td>
                                <td className="amout-table">15€</td> 
                                <td className="amout-table">30€</td> 
                                <td className="amout-table">60€</td>  
                            </tr>
                            <tr>
                                <td className="quotas-table">Solidaria</td>
                                <td className="amout-table">30€</td> 
                                <td className="amout-table">60€</td> 
                                <td className="amout-table">120€</td>  
                            </tr>
                        </table>
                        <div className="radio-input-associat-container">
                            <div>
                                <input 
                                    type="radio" 
                                    id="minima-trimestral" 
                                    name="radioInput" 
                                    value="15"
                                    onChange={handlerInput}/>
                                <label htmlFor="minima-trimestral">Mínima Trimestral</label> 
                                <input 
                                    type="radio" 
                                    id="minima-semestral" 
                                    name="radioInput" 
                                    value="30"
                                    onChange={handlerInput}/>
                                <label htmlFor="minima-semestral">Mínima Semestral</label>
                            </div>
                            <div>
                                <input 
                                    type="radio" 
                                    id="minima-anual" 
                                    name="radioInput" 
                                    value="60"
                                    onChange={handlerInput}/>
                                <label htmlFor="minima-anual">Mínima Anual</label>
                                <input 
                                    type="radio" 
                                    id="solidaria-trimestral" 
                                    name="radioInput" 
                                    value="30"
                                    onChange={handlerInput}/>
                                <label htmlFor="solidaria-trimestral">Solidaria Trimestral</label>
                            </div> 
                            <div>
                                <input 
                                    type="radio" 
                                    id="solidaria-semestral" 
                                    name="radioInput" 
                                    value="60"
                                    onChange={handlerInput}/>
                                <label htmlFor="solidaria-semestral">Solidaria Semestral</label>
                                <input 
                                    type="radio" 
                                    id="solidaria-anual" 
                                    name="radioInput" 
                                    value="120"
                                    onChange={handlerInput}/>
                                <label htmlFor="solidaria-anual">Solidaria Anual</label>
                            </div>
                            <div>
                                <input 
                                    type="radio" 
                                    id="other" 
                                    name="radioInput"/>
                                <label htmlFor="other">
                                    Altre import:
                                    <input
                                        id="input-place" 
                                        type="number"
                                        name="radioInput"
                                        placeholder="1"
                                        onChange={handlerInput}
                                        value={associatData.radioInput}/>
                                        €/any
                                </label>
                            </div>
                    </div>
                    <p>Ordre de domiciliació de càrrec directe</p>
                    <label>
                        Banc: <br/>
                        <input
                            type="text" 
                            name="bankName"
                            placeholder="Ingrese el nombre de su banco"
                            onChange={handlerInput}
                            value={associatData.bankName}
                            required
                            /> <br/>
                    </label>  
                    <label>
                        IBAN: <br/>
                        <input
                            type="text" 
                            name="IBAN"
                            placeholder="Ingrese el nombre de su banco"
                            onChange={handlerInput}
                            value={associatData.IBAN}
                            required
                            /> <br/>
                    </label>  
                    <button
                        id="submit-btn"
                        type="submit" 
                        value="Submit">Enviar</button>
                </form>
            <button id="close-button-associat" onClick={onClose}>X</button>
            {children}
            </div>
        </div> ,
        document.getElementById("portal")
    );
};

export default AssociatModal;