import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import Navbar from './components/Navbar.jsx';

export default function App() {
  return <><Navbar title="Almoxarifado industrial" count={0} /><main><Routes>
    <Route path="/" element={<Home title="Almoxarifado industrial" name="Felipe Mazzi" count={0} />} />
    <Route path="/itens/novo" element={<h1>Cadastrar item</h1>} />
    <Route path="/itens" element={<h1>Itens cadastrados</h1>} />
    <Route path="*" element={<NotFound />} />
  </Routes></main></>;
}
