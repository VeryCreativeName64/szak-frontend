import React, { useState, useContext } from 'react';
import { ApiContext } from '../contexts/ApiContext';

const Urlap = () => {
    const { adatUj } = useContext(ApiContext);

    // Kezdőállapot az űrlap mezőinek
    const [adat, setAdat] = useState({
        szakdoga_nev: "",
        tagok_neve: "",
        oldallink: "",
        githublink: ""
    });

    // Figyeljük a változásokat az input mezőkben
    const valtozasKezeles = (event) => {
        const { id, value } = event.target;
        setAdat({ ...adat, [id]: value });
    };

    // Az űrlap elküldése
    const elkuld = (event) => {
        event.preventDefault(); // Megakadályozzuk az oldal újratöltődését
        adatUj(adat); // Meghívjuk a Context-ben lévő mentést [cite: 20]
        
        // Mezők ürítése a mentés után
        setAdat({
            szakdoga_nev: "",
            tagok_neve: "",
            oldallink: "",
            githublink: ""
        });
    };

    return (
        <form className="mt-4 p-3 border rounded bg-light" onSubmit={elkuld}>
            <div className="mb-3">
                <label htmlFor="szakdoga_nev" className="form-label">Szakdolgozat címe</label>
                <input type="text" className="form-control" id="szakdoga_nev" value={adat.szakdoga_nev} onChange={valtozasKezeles} required />
            </div>
            <div className="mb-3">
                <label htmlFor="tagok_neve" className="form-label">Készítők neve</label>
                <input type="text" className="form-control" id="tagok_neve" value={adat.tagok_neve} onChange={valtozasKezeles} required />
            </div>
            <div className="mb-3">
                <label htmlFor="oldallink" className="form-label">Az oldal elérhetősége</label>
                <input type="text" className="form-control" id="oldallink" value={adat.oldallink} onChange={valtozasKezeles} />
            </div>
            <div className="mb-3">
                <label htmlFor="githublink" className="form-label">GitHub elérhetőség</label>
                <input type="text" className="form-control" id="githublink" value={adat.githublink} onChange={valtozasKezeles} />
            </div>
            <button type="submit" className="btn btn-outline-secondary w-25">Új</button>
        </form>
    );
};

export default Urlap;