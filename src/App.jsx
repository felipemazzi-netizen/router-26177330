import React, { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Cadastro from './pages/Cadastro.jsx';
import Detalhes from './pages/Detalhes.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import Visualizacao from './pages/Visualizacao.jsx';
import { nome, ra, title } from './parameters.js';
import { loadRecords, saveRecords } from './storage.js';

export default function App() {
  const [records, setRecords] = useState(() => loadRecords());
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    setStorageError(!saveRecords(records));
  }, [records]);

  function adicionarRegistro(record) {
    setRecords((previous) => [...previous, record]);
  }

  function removerRegistro(id) {
    setRecords((previous) => previous.filter((record) => record.id !== id));
  }

  return (
    <>
      <Navbar title={title} count={records.length} />
      <main>
        {storageError && <p className="notice" role="alert">O navegador não conseguiu salvar os itens. Alterações podem se perder ao recarregar.</p>}
        <Routes>
          <Route path="/" element={<Home title={title} name={nome} count={records.length} />} />
          <Route path="/itens/novo" element={<Cadastro adicionarRegistro={adicionarRegistro} />} />
          <Route path="/itens" element={<Visualizacao title={title} records={records} removerRegistro={removerRegistro} />} />
          <Route path="/itens/:id" element={<Detalhes records={records} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer>{nome} · RA {ra}</footer>
    </>
  );
}
