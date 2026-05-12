import React, { useState, useEffect } from 'react';
import { api } from '../api';

function ResumoPorEstado() {
  const [registros, setRegistros] = useState([]);
  const [estados, setEstados] = useState([]);

  useEffect(() => {
    loadDados();
  }, []);

  const loadDados = async () => {
    try {
      const response = await api.getAll();
      setRegistros(response.data);
      const responseEstados = await api.getEstados();
      setEstados(responseEstados.data);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    }
  };

  const calcularTotalPorEstado = (estado) => {
    return registros
      .filter(r => r.estado === estado)
      .reduce((total, r) => total + r.quantidadeAplicada, 0);
  };

  const calcularTotalPorVacinaEstado = (estado, vacina) => {
    return registros
      .filter(r => r.estado === estado && r.vacina === vacina)
      .reduce((total, r) => total + r.quantidadeAplicada, 0);
  };

  const vacinas = [...new Set(registros.map(r => r.vacina))];

  return (
    <div>
      <h2>Resumo por Estado</h2>

      <table>
        <thead>
          <tr>
            <th>Estado</th>
            <th>Total de Aplicações</th>
            {vacinas.map(v => <th key={v}>{v}</th>)}
          </tr>
        </thead>
        <tbody>
          {estados.map(estado => (
            <tr key={estado}>
              <td>{estado}</td>
              <td><strong>{calcularTotalPorEstado(estado)}</strong></td>
              {vacinas.map(vacina => (
                <td key={vacina}>{calcularTotalPorVacinaEstado(estado, vacina)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: '20px' }}>
        <h3>Resumo Geral</h3>
        <p><strong>Total de Registros:</strong> {registros.length}</p>
        <p><strong>Total de Aplicações:</strong> {registros.reduce((t, r) => t + r.quantidadeAplicada, 0)}</p>
      </div>
    </div>
  );
}

export default ResumoPorEstado;