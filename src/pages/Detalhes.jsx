import React from 'react';
import { Link, useParams } from 'react-router-dom';

const number = new Intl.NumberFormat('pt-BR');

// O App passa os registros. O Router fornece o id usado para achar o item.
export default function Detalhes({ records }) {
  const { id } = useParams();
  const record = records.find((item) => String(item.id) === id);

  return (
    <section>
      <h1>{record ? record.description : 'Item não encontrado'}</h1>
      {record ? (
        <dl>
          <dt>Descrição</dt><dd>{record.description}</dd>
          <dt>Quantidade</dt><dd>{number.format(record.quantity)}</dd>
          <dt>Unidade</dt><dd>{record.unit}</dd>
          <dt>Código</dt><dd>{record.code}</dd>
        </dl>
      ) : (
        <p>Este registro pode ter sido removido ou o endereço pode estar incorreto.</p>
      )}
      <Link to="/itens">Voltar para visualização</Link>
    </section>
  );
}
