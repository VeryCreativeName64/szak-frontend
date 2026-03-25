import React from 'react';
import { ApiProvider } from './contexts/ApiContext';
import Szakdolgozatok from './components/Szakdolgozatok';
import Urlap from './components/Urlap';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <ApiProvider>
      <div className="container">
        <header className="text-center my-4">
          <h1>Számalk-Szalézi technikum szakdolgozatai</h1>
        </header>
        
        <main>
          <section className="lista-resz">
            <Szakdolgozatok />
          </section>
          
          <section className="urlap-resz mt-5">
            <h3 className="mb-3">Admin oldal - Új szakdolgozat</h3>
            <Urlap />
          </section>
        </main>
      </div>
    </ApiProvider>
  );
}

export default App;