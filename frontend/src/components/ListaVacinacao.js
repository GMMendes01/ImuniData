import React, { useState, useEffect } from 'react';
import { api } from '../api';

function ListaVacinacao() {
  const [registros, setRegistros] = useState([]);
  const [vacinas, setVacinas] = useState([]);
  const [estados, setEstados] = useState([]);
  const [filtroVacina, setFiltroVacina] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('');
  const [mensagem, setMensagem] = useState('');

  useEffect(() => {
    loadRegistros();
    loadVacinas();
    loadEstados();
  }, []);

  useEffect(() => {
    loadRegistros();
  }, [filtroVacina, filtroEstado]);

  const loadRegistros = async () => {
    try {
      const params = {};
      if (filtroVacina) params.vacina = filtroVacina;
      if (filtroEstado) params.estado = filtroEstado;

      const response = await api.getAll(params);
      setRegistros(response.data);
    } catch (error) {
      console.error('Erro ao carregar registros:', error);
    }
  };

  const loadVacinas = async () => {
    try {
      const response = await api.getVacinas();
      setVacinas(response.data);
    } catch (error) {
      console.error('Erro ao carregar vacinas:', error);
    }
  };

  const loadEstados = async () => {
    try {
      const response = await api.getEstados();
      setEstados(response.data);
    } catch (error) {
      console.error('Erro ao carregar estados:', error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja excluir este registro?')) {
      try {
        await api.delete(id);
        setMensagem('Registro excluído com sucesso!');
        loadRegistros();
      } catch (error) {
        setMensagem('Erro ao excluir registro.');
      }
    }
  };

  return (
    <div>
      <h2>Dashboard de Vacinação</h2>

      {mensagem && <div className="alert alert-success">{mensagem}</div>}

      <div className="filters">
        <select value={filtroVacina} onChange={(e) => setFiltroVacina(e.target.value)}>
          <option value="">Todas as Vacinas</option>
          {vacinas.map(v => <option key={v} value={v}>{v}</option>)}
        </select>

        <select value={filtroEstado} onChange={(e) => setFiltroEstado(e.target.value)}>
          <option value="">Todos os Estados</option>
          {estados.map(e => <option key={e} value={e}>{e}</option>)}
        </select>

        <button className="btn btn-primary" onClick={() => { setFiltroVacina(''); setFiltroEstado(''); }}>
          Limpar Filtros
        </button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Município</th>
            <th>Estado</th>
            <th>Vacina</th>
            <th>Dose</th>
            <th>Quantidade</th>
            <th>Data</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {registros.map(registro => (
            <tr key={registro.id}>
              <td>{registro.id}</td>
              <td>{registro.municipio}</td>
              <td>{registro.estado}</td>
              <td>{registro.vacina}</td>
              <td>{registro.dose}</td>
              <td>{registro.quantidadeAplicada}</td>
              <td>{registro.dataRegistro}</td>
              <td>
                <button className="btn btn-edit" onClick={() => alert('Funcionalidade de edição em desenvolvimento')}>
                  Editar
                </button>
                <button className="btn btn-danger" onClick={() => handleDelete(registro.id)}>
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {registros.length === 0 && <p>Nenhum registro encontrado.</p>}
    </div>
  );
}

export default ListaVacinacao;