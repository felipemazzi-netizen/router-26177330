import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { units } from '../parameters.js';
import { normalizeRecord } from '../records.js';

const empty = { description: '', quantity: '', unit: '', code: '' };

// adicionarRegistro vem do App. A página controla apenas o rascunho local.
export default function Cadastro({ adicionarRegistro }) {
  const [fields, setFields] = useState(empty);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Cada edição mantém os outros campos e atualiza só o campo digitado.
  function change(event) {
    const { name, value } = event.target;
    setFields((previous) => ({ ...previous, [name]: value }));
  }

  // Valida, aplica a capitalização B3 e delega a inclusão ao App.
  function submit(event) {
    event.preventDefault();
    const record = normalizeRecord(fields);
    if (!record) {
      setError('Preencha os quatro campos e informe uma quantidade válida.');
      return;
    }
    adicionarRegistro({ id: Date.now(), ...record });
    navigate('/itens');
  }

  return (
    <section>
      <h1>Cadastrar item</h1>
      <p>A descrição será salva com inicial maiúscula em cada palavra.</p>
      <form onSubmit={submit} noValidate>
        <label>Descrição<input name="description" value={fields.description} onChange={change} required /></label>
        <label>Quantidade<input name="quantity" type="number" step="any" value={fields.quantity} onChange={change} required /></label>
        <label>Unidade<select name="unit" value={fields.unit} onChange={change} required>
          <option value="">Selecione</option>
          {units.map((unit) => <option key={unit} value={unit}>{unit}</option>)}
        </select></label>
        <label>Código<input name="code" value={fields.code} onChange={change} required /></label>
        {error && <p className="notice" role="alert">{error}</p>}
        <button type="submit">Salvar</button>
      </form>
    </section>
  );
}
