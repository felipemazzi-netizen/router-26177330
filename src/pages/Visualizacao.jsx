import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { filterRecords, orderRecords } from '../records.js';

const number = new Intl.NumberFormat('pt-BR');

// O App envia o título, o inventário e a função que remove um registro.
// O texto da busca fica nesta tela. A tabela ordena e soma somente o resultado exibido.
export default function Visualizacao({ title, records, removerRegistro }) {
  const [query, setQuery] = useState('');
  const visible = orderRecords(filterRecords(records, query));
  const sum = visible.reduce((total, record) => total + record.quantity, 0);

  // Pede confirmação antes de atualizar o inventário compartilhado pelo App.
  function confirmarRemocao(record) {
    if (window.confirm(`Remover "${record.description}" do almoxarifado?`)) {
      removerRegistro(record.id);
    }
  }

  return (
    <section>
      <h1>Itens cadastrados</h1>
      <p>{title}</p>
      {records.length === 0 ? (
        <p>Nenhum item cadastrado. <Link to="/itens/novo">Cadastrar um item</Link></p>
      ) : (
        <>
          <label className="item-search">
            Buscar pela descrição
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
          </label>
          {visible.length === 0 ? (
            <p role="status">Nenhum item corresponde à busca.</p>
          ) : (
            <div className="table-wrap" role="region" aria-label="Tabela de itens" tabIndex={0}>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Descrição</th>
                    <th scope="col" className="quantity">Quantidade</th>
                    <th scope="col">Unidade</th>
                    <th scope="col">Código</th>
                    <th scope="col">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {visible.map((record) => (
                    <tr key={record.id}>
                      <th scope="row"><Link to={`/itens/${record.id}`}>{record.description}</Link></th>
                      <td className="quantity">{number.format(record.quantity)}</td>
                      <td>{record.unit}</td>
                      <td>{record.code}</td>
                      <td><button className="remove-item" type="button" aria-label={`Remover ${record.description}`} onClick={() => confirmarRemocao(record)}>Remover</button></td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <th scope="row">Soma numérica dos itens exibidos</th>
                    <td className="quantity">{number.format(sum)}</td>
                    <td colSpan={3}>Unidades variadas</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  );
}
