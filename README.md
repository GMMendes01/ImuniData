# ImuniData - Sistema de Monitoramento de Vacinação

Sistema Full Stack para monitoramento e análise de dados de vacinação.

## 📋 Dicionário de Dados

### Entidade: RegistroVacinacao

| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | Long | Identificador único (gerado automaticamente) |
| municipio | String | Nome do município onde ocorreu a vacinação |
| estado | String | Sigla do estado (ex: SP, RJ, MG) |
| vacina | String | Tipo da vacina (BCG, Gripe, Covid-19, Hepatite B, DTP) |
| dose | String | Número da dose (1ª, 2ª, Reforço) |
| quantidadeAplicada | Integer | Número de doses aplicadas |
| dataRegistro | LocalDate | Data da aplicação no formato dd/mm/aaaa |

## 🛣️ Mapeamento de Rotas API

| Método | Rota | Descrição | Status |
|--------|------|-----------|--------|
| GET | /api/vacinacao | Lista todos os registros | 200 OK |
| GET | /api/vacinacao?vacina=XXX | Filtra por tipo de vacina | 200 OK |
| GET | /api/vacinacao?estado=XX | Filtra por estado | 200 OK |
| GET | /api/vacinacao/{id} | Busca registro por ID | 200 OK / 404 |
| POST | /api/vacinacao | Cadastra novo registro | 201 Created |
| PUT | /api/vacinacao/{id} | Atualiza registro existente | 200 OK / 404 |
| DELETE | /api/vacinacao/{id} | Remove registro | 204 No Content / 404 |
| GET | /api/vacinacao/estados | Lista estados distintos | 200 OK |
| GET | /api/vacinacao/vacinas | Lista vacinas distintas | 200 OK |

## 🔧 Justificativa Técnica: Uso de Optional

O `Optional<T>` é fundamental para a segurança do código contra valores nulos:

1. **Prevenção de NullPointerException**: Força o desenvolvedor a tratar o caso de valor ausente
2. **Código mais explícito**: Indica claramente que um método pode não retornar valor
3. **Melhor legibilidade**: Facilita a manutenção ao deixar explícito o comportamento es esperado

```java
public Optional<RegistroVacinacao> findById(Long id) {
    return repository.findById(id);
}
```

## 🚀 Como Executar

### Backend (Java)
```bash
cd backend
mvn spring-boot:run
```

Acesse: http://localhost:8080/h2-console
- JDBC URL: jdbc:h2:mem:imunidata
- Username: sa
- Password: (vazio)

### Frontend (React)
```bash
cd frontend
npm install
npm start
```

Acesse: http://localhost:3000

## 🛠️ Tecnologias

- **Backend**: Java 17, Spring Boot 3.2, JPA/Hibernate, H2 Database, OpenCSV
- **Frontend**: React 18, Axios
- **Build**: Maven

## 📊 Funcionalidades

- [x] Carga de dados via CSV
- [x] CRUD completo de registros
- [x] Filtros por vacina e estado
- [x] Dashboard com listagem
- [x] Resumo por estado
- [x] Tratamento de erros 404