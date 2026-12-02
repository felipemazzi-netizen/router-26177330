import React, { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Cadastro from './pages/Cadastro.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import Visualizacao from './pages/Visualizacao.jsx';
import { initialRecords, nome, ra, title } from './parameters.js';

export default function App() {
  const [records, setRecords] = useState(initialRecords);

  function adicionarRegistro(record) {
    setRecords((previous) => [...previous, record]);
  }

  return (
    <>
      <Navbar title={title} count={records.length} />
      <main>
        <Routes>
          <Route path="/" element={<Home title={title} name={nome} count={records.length} />} />
          <Route path="/itens/novo" element={<Cadastro adicionarRegistro={adicionarRegistro} />} />
          <Route path="/itens" element={<Visualizacao title={title} records={records} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer>{nome} · RA {ra}</footer>
    </>
  );
}
