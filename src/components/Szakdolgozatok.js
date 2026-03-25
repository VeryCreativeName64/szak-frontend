import React, { useContext } from 'react';
import { ApiContext } from '../contexts/ApiContext';
import Szakdolgozat from './Szakdolgozat';

const Szakdolgozatok = () => {
    const { szakdogaLista } = useContext(ApiContext);

    return (
        <div className="table-responsive">
            <table className="table table-striped table-hover">
                <thead className="table-dark">
                    <tr>
                        <th>Szakdolgozat címe</th>
                        <th>Készítők neve</th>
                        <th>GitHub link</th>
                        <th>Szakdolgozat elérhetősége</th>
                        <th>Műveletek</th>
                    </tr>
                </thead>
                <tbody>
                    {szakdogaLista.map((item) => (
                        <Szakdolgozat 
                            key={item.id} 
                            szakdoga={item} 
                        />
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Szakdolgozatok;