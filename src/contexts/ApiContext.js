import { createContext, useState, useEffect } from "react";
import { axiosInstance } from "./axiosInstance";

export const ApiContext = createContext();

export const ApiProvider = ({ children }) => {
    const [szakdogaLista, setSzakdogaLista] = useState([]);

    const normalizalAdat = (adat) => ({
        ...adat,
        githublink: adat.githublink?.trim() ? adat.githublink.trim() : null,
        oldallink: adat.oldallink?.trim() ? adat.oldallink.trim() : null,
    });

    const getAdatok = async () => {
        try {
            const response = await axiosInstance.get("/szakdogak");
            setSzakdogaLista(response.data);
        } catch (error) {
            console.error("Hiba a lekérésnél:", error);
        }
    };


    const adatUj = async (adat) => {
        try {
            await axiosInstance.post("/szakdogak", normalizalAdat(adat));
            getAdatok(); 
        } catch (error) {
            console.error("Hiba a mentésnél:", error);
        }
    };


    const adatTorol = async (id) => {
        try {
            await axiosInstance.delete(`/szakdogak/${id}`);
            getAdatok(); 
        } catch (error) {
            console.error("Hiba a törlésnél:", error);
        }
    };


    const adatModosit = async (id, adat) => {
        try {
            await axiosInstance.put(`/szakdogak/${id}`, normalizalAdat(adat));
            getAdatok(); 
        } catch (error) {
            console.error("Hiba a módosításnál:", error);
        }
    };

    useEffect(() => {
        getAdatok();
    }, []);

    return (
        <ApiContext.Provider value={{ szakdogaLista, adatUj, adatTorol, adatModosit }}>
            {children}
        </ApiContext.Provider>
    );
};