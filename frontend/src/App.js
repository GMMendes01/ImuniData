import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ListaVacinacao from './components/ListaVacinacao';
import CadastroVacinacao from './components/CadastroVacinacao';
import ResumoPorEstado from './components/ResumoPorEstado';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <header>
          <h1>ImuniData - Sistema de Monitoramento de Vacinação</h1>
          <nav>
            <Link to="/">Dashboard</Link>
            <Link to="/cadastrar">Cadastrar Vacinação</Link>
            <Link to="/resumo">Resumo por Estado</Link>
          </nav>
        </header>
        <main className="container">
          <Routes>
            <Route path="/" element={<ListaVacinacao />} />
            <Route path="/cadastrar" element={<CadastroVacinacao />} />
            <Route path="/resumo" element={<ResumoPorEstado />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;