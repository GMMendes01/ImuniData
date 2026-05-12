import React, { useState } from 'react';
import { api } from '../api';
import { useNavigate } from 'react-router-dom';

function CadastroVacinacao() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    municipio: '',
    estado: '',
    vacina: '',
    dose: '1ª',
    quantidadeAplicada: '',
    dataRegistro: ''
  });
  const [mensagem, setMensagem] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.create({
        ...formData,
        quantidadeAplicada: parseInt(formData.quantidadeAplicada)
      });
      setMensagem('Registro cadastrado com sucesso!');
      setTimeout(() => navigate('/'), 2000);
    } catch (error) {
      setMensagem('Erro ao cadastrar registro.');
    }
  };

  return (
    <div>
      <h2>Cadastrar Nova Vacinação</h2>

      {mensagem && (
        <div className={`alert ${mensagem.includes('sucesso') ? 'alert-success' : 'alert-danger'}`}>
          {mensagem}
        </div>
      )}

      <form className="form-container" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Município:</label>
          <input
            type="text"
            name="municipio"
            value={formData.municipio}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Estado (Sigla):</label>
          <input
            type="text"
            name="estado"
            value={formData.estado}
            onChange={handleChange}
            maxLength="2"
            required
          />
        </div>

        <div className="form-group">
          <label>Vacina:</label>
          <select
            name="vacina"
            value={formData.vacina}
            onChange={handleChange}
            required
          >
            <option value="">Selecione...</option>
            <option value="BCG">BCG</option>
            <option value="Gripe">Gripe</option>
            <option value="Covid-19">Covid-19</option>
            <option value="Hepatite B">Hepatite B</option>
            <option value="DTP">DTP</option>
          </select>
        </div>

        <div className="form-group">
          <label>Dose:</label>
          <select
            name="dose"
            value={formData.dose}
            onChange={handleChange}
            required
          >
            <option value="1ª">1ª</option>
            <option value="2ª">2ª</option>
            <option value="Reforço">Reforço</option>
          </select>
        </div>

        <div className="form-group">
          <label>Quantidade Aplicada:</label>
          <input
            type="number"
            name="quantidadeAplicada"
            value={formData.quantidadeAplicada}
            onChange={handleChange}
            min="1"
            required
          />
        </div>

        <div className="form-group">
          <label>Data do Registro:</label>
          <input
            type="date"
            name="dataRegistro"
            value={formData.dataRegistro}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">Cadastrar</button>
      </form>
    </div>
  );
}

export default CadastroVacinacao;