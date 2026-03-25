import React, { useContext } from 'react';
import { ApiContext } from '../contexts/ApiContext';

const Szakdolgozat = ({ szakdoga }) => {
    const { adatTorol } = useContext(ApiContext);

    return (
        <tr>
            <td>{szakdoga.szakdoga_nev}</td>
            <td>{szakdoga.tagok_neve}</td>
            <td>
                <a href={szakdoga.githublink} target="_blank" rel="noreferrer">
                    GitHub link
                </a>
            </td>
            <td>
                <a href={szakdoga.oldallink} target="_blank" rel="noreferrer">
                    Weboldal
                </a>
            </td>
            <td>
                
                <button 
                    className="btn btn-danger btn-sm" 
                    onClick={() => adatTorol(szakdoga.id)}
                >
                    ❌
                </button>
                <button className="btn btn-warning btn-sm ms-2">
                    ✏️
                </button>
            </td>
        </tr>
    );
};

export default Szakdolgozat;