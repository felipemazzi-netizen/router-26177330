import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar({ title, count }) {
  return (
    <header>
      <nav aria-label="Navegação principal">
        <strong>{title}</strong>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/itens/novo">Cadastro</NavLink>
        <NavLink to="/itens" end>Visualização ({count})</NavLink>
      </nav>
    </header>
  );
}
