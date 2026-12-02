import React from 'react';
import { Link } from 'react-router-dom';
import { orderRecords } from '../records.js';

const number = new Intl.NumberFormat('pt-BR');

// O App passa title como constante e records como estado compartilhado.
// A ordenação trabalha com uma cópia para manter o estado imutável.
export default function Visualizacao({ title, records }) {
  const sorted = orderRecords(records);
  const sum = records.reduce((total, record) => total + record.quantity, 0);
  return (
    <section>
      <h1>Itens cadastrados</h1>
      <p>{title}</p>
      {sorted.length === 0 ? (
        <p>Nenhum item cadastrado. <Link to="/itens/novo">Cadastrar um item</Link></p>
      ) : (
        <>
          <div className="table-wrap" role="region" aria-label="Tabela de itens" tabIndex={0}>
            <table>
              <thead><tr><th scope="col">Descrição</th><th scope="col" className="quantity">Quantidade</th><th scope="col">Unidade</th><th scope="col">Código</th></tr></thead>
              <tbody>{sorted.map((record) => (
                <tr key={record.id}>
                  <th scope="row">{record.description}</th>
                  <td className="quantity">{number.format(record.quantity)}</td>
                  <td>{record.unit}</td>
                  <td>{record.code}</td>
                </tr>
              ))}</tbody>
              <tfoot><tr><th scope="row">Soma numérica</th><td className="quantity">{number.format(sum)}</td><td colSpan={2}>Unidades variadas</td></tr></tfoot>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
