import React from 'react';
import { Link, useLocation } from 'react-router-dom';

// O Router fornece o caminho atual. Esta tela não depende do inventário do App.
export default function NotFound() {
  const { pathname } = useLocation();
  return (
    <section>
      <h1>Página não encontrada</h1>
      <p>O caminho <code>{pathname}</code> não existe.</p>
      <Link to="/">Voltar para Home</Link>
    </section>
  );
}
