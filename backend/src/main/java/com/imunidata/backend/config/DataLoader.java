package com.imunidata.backend.config;

import com.imunidata.backend.service.RegistroVacinacaoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataLoader implements CommandLineRunner {

    @Autowired
    private RegistroVacinacaoService service;

    @Override
    public void run(String... args) throws Exception {
        // Carrega dados do CSV ao iniciar a aplicação
        try {
            service.carregarDadosCSV("src/main/resources/dados_vacinacao.csv");
            System.out.println("Dados de vacinação carregados com sucesso!");
        } catch (Exception e) {
            System.err.println("Erro ao carregar dados: " + e.getMessage());
        }
    }
}