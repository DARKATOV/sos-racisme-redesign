import "./Associat.css";
import React, { useState } from "react";
import asociateRequest from "../request/asociateRequest";
import PieChart from "./PieChart";
const initialState = {
    nameAndSurname: "",
    DNIorNIE: "",
    email: "",
    city: "",
    phoneNumber: "",
    radioInput: "",
    bankName: "",
    IBAN: "",
};

const Associat = () => {
    const [associatData, setAssociatData] = useState(initialState);

    const handlerInput = (e) => {
        setAssociatData({
            ...associatData,
            [e.target.name]: e.target.value,
        });
    };

    const handlerSubmit = (e) => {
        e.preventDefault();
        setAssociatData(initialState);
        asociateRequest(associatData);
        alert("data enviada c;");
    };

    return (
        <>
        <div className="associat-bg-container"></div>
        <div className="asociate-whole-page">
            <div className="asociate-page">
                <div className="asociate-block">
                    <h1 className="asociate-h1">
                        Vols formar part de l’associació i donar suport a la lluita contra
                        el racisme?
                    </h1>
                    <p>
                        Necessitem el teu suport per continuar ajudant a les centenars de
                        persones que, cada any, venen a SOS Racisme per fer visible les
                        injustícies que el racisme produeix i defensar els seus drets. Amb
                        la teva aportació podrem posar en marxa campanyes, accions de
                        sensibilització i formació antiracista, així com lluitar per canviar
                        lleis i polítiques racistes. Des del 2018, les donacions econòmiques
                        a SOS Racisme poden desgravar-se a la declaració fiscal, tant si sou
                        persones físiques com entitats jurídiques. T’expliquem tots els
                        avantatges. Associar-se és…
                        <ol>
                            <li>
                                <strong>Organitzar-se</strong> i treballar al costat de persones
                                compromeses amb els drets i la dignitat.
                            </li>
                            <li>
                                <strong>Rebre informació</strong> de qualitat en primícia sobre
                                racisme i moviments antiracistes a Catalunya.
                            </li>
                            <li>
                                <strong>Decidir el rumb de l’entitat</strong> i reforçar amb
                                constància i compromís la seva independència econòmica.
                            </li>
                        </ol>
                    </p>
                </div>

                <iframe
                    width="40%"
                    height="315"
                    src="https://www.youtube.com/embed/ZEBI4XfN9Ds"
                    title="YouTube video player"
                ></iframe>

                <div className="asociate-block">
                    <h1>Ja tenim la Utilitat Pública!</h1>
                    <p>
                        Aquest reconeixement del Ministeri d’Interior és un segell de
                        confiança que, a més, permet la desgravació fiscal de les
                        aportacions de les sòcies. Una manera de forçar l’administració
                        pública a donar suport a l’antiracisme a través de les devolucions
                        d’Hisenda. <strong>T’hi sumes? </strong>
                    </p>
                    <img
                        width="100%"
                        alt="no cargó la imagen >:U"
                        src="http://www.sosracisme.org/wp-content/uploads/2020/06/Twitter-B%C3%A0nner-paraules-clauFEM-NOS-FORTES-2.png"
                    ></img>
                </div>

                <PieChart />



            </div>
            <div className="associate-block">
                <div className="associat-modal1">
                    <h1>Associa't</h1>
                    <p>
                        Si vols associar-te a la lluita contra el racisme, omple aquest
                        formulari.
                    </p>
                    <form onSubmit={handlerSubmit} className="associat-form">
                        <label>
                            Nom i cognoms: <br />
                            <input
                                type="text"
                                name="nameAndSurname"
                                placeholder="Ingrese su nombre"
                                onChange={handlerInput}
                                value={associatData.nameAndSurname}
                                required
                            />{" "}
                            <br />
                        </label>
                        <label>
                            DNI/NIE: <br />
                            <input
                                type="text"
                                name="DNIorNIE"
                                placeholder="Ingrese su identificación"
                                onChange={handlerInput}
                                value={associatData.DNIorNIE}
                                required
                            />{" "}
                            <br />
                        </label>
                        <label>
                            Correu electrònic: <br />
                            <input
                                type="email"
                                name="email"
                                placeholder="Ingrese su email"
                                onChange={handlerInput}
                                value={associatData.email}
                                required
                            />{" "}
                            <br />
                        </label>
                        <label>
                            Població: <br />
                            <input
                                type="text"
                                name="city"
                                placeholder="Ingrese una ciudad"
                                onChange={handlerInput}
                                value={associatData.city}
                                required
                            />{" "}
                            <br />
                        </label>
                        <label>
                            Telèfon: <br />
                            <input
                                type="number"
                                name="phoneNumber"
                                placeholder="Ingrese su número de Teléfono"
                                onChange={handlerInput}
                                value={associatData.phoneNumber}
                                required
                                minLength="9"
                                maxLength="9"
                            />{" "}
                            <br />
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
                                    onChange={handlerInput}
                                />
                                <label htmlFor="minima-trimestral">Mínima Trimestral</label>
                                <input
                                    type="radio"
                                    id="minima-semestral"
                                    name="radioInput"
                                    value="30"
                                    onChange={handlerInput}
                                />
                                <label htmlFor="minima-semestral">Mínima Semestral</label>
                            </div>
                            <div>
                                <input
                                    type="radio"
                                    id="minima-anual"
                                    name="radioInput"
                                    value="60"
                                    onChange={handlerInput}
                                />
                                <label htmlFor="minima-anual">Mínima Anual</label>
                                <input
                                    type="radio"
                                    id="solidaria-trimestral"
                                    name="radioInput"
                                    value="30"
                                    onChange={handlerInput}
                                />
                                <label htmlFor="solidaria-trimestral">
                                    Solidaria Trimestral
                                </label>
                            </div>
                            <div>
                                <input
                                    type="radio"
                                    id="solidaria-semestral"
                                    name="radioInput"
                                    value="60"
                                    onChange={handlerInput}
                                />
                                <label htmlFor="solidaria-semestral">
                                    Solidaria Semestral
                                </label>
                                <input
                                    type="radio"
                                    id="solidaria-anual"
                                    name="radioInput"
                                    value="120"
                                    onChange={handlerInput}
                                />
                                <label htmlFor="solidaria-anual">Solidaria Anual</label>
                            </div>
                            <div>
                                <input type="radio" id="other" name="radioInput" />
                                <label htmlFor="other">
                                    Altre import:
                                    <input
                                        id="input-place"
                                        type="number"
                                        name="radioInput"
                                        placeholder="1"
                                        onChange={handlerInput}
                                        value={associatData.radioInput}
                                    />
                                    €/any
                                </label>
                            </div>
                        </div>
                        <p>Ordre de domiciliació de càrrec directe</p>
                        <label>
                            Banc: <br />
                            <input
                                type="text"
                                name="bankName"
                                placeholder="Ingrese el nombre de su banco"
                                onChange={handlerInput}
                                value={associatData.bankName}
                                required
                            />{" "}
                            <br />
                        </label>
                        <label>
                            IBAN: <br />
                            <input
                                type="text"
                                name="IBAN"
                                placeholder="Ingrese el nombre de su banco"
                                onChange={handlerInput}
                                value={associatData.IBAN}
                                required
                            />{" "}
                            <br />
                        </label>
                        <button id="submit-btn" type="submit" value="Submit">
                            Enviar
                        </button>
                    </form>
                </div>
            </div>
        </ div>
        </>
    );
};

export default Associat;
