import React from 'react';
import { Link } from 'react-router-dom';

// O App fornece o nome do sistema, o nome do aluno e a quantidade atual.
export default function Home({ title, name, count }) {
  return (
    <section>
      <h1>{title}</h1>
      <p>Responsável pelo projeto: {name}</p>
      <p><strong>{count}</strong> {count === 1 ? 'registro cadastrado' : 'registros cadastrados'}.</p>
      <Link to="/itens/novo">Cadastrar um item</Link>
    </section>
  );
}
