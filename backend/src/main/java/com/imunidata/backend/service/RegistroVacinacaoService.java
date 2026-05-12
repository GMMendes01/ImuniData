package com.imunidata.backend.service;

import com.imunidata.backend.model.RegistroVacinacao;
import com.imunidata.backend.repository.RegistroVacinacaoRepository;
import com.opencsv.CSVReader;
import com.opencsv.exceptions.CsvValidationException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.FileReader;
import java.io.IOException;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Optional;

@Service
public class RegistroVacinacaoService {

    @Autowired
    private RegistroVacinacaoRepository repository;

    public List<RegistroVacinacao> findAll() {
        return repository.findAll();
    }

    public Optional<RegistroVacinacao> findById(Long id) {
        return repository.findById(id);
    }

    public List<RegistroVacinacao> findByVacina(String vacina) {
        return repository.findByVacina(vacina);
    }

    public List<RegistroVacinacao> findByEstado(String estado) {
        return repository.findByEstado(estado);
    }

    public RegistroVacinacao save(RegistroVacinacao registro) {
        return repository.save(registro);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }

    public RegistroVacinacao update(Long id, RegistroVacinacao novoRegistro) {
        Optional<RegistroVacinacao> existing = repository.findById(id);
        if (existing.isPresent()) {
            RegistroVacinacao registro = existing.get();
            registro.setMunicipio(novoRegistro.getMunicipio());
            registro.setEstado(novoRegistro.getEstado());
            registro.setVacina(novoRegistro.getVacina());
            registro.setDose(novoRegistro.getDose());
            registro.setQuantidadeAplicada(novoRegistro.getQuantidadeAplicada());
            registro.setDataRegistro(novoRegistro.getDataRegistro());
            return repository.save(registro);
        }
        return null;
    }

    public void carregarDadosCSV(String caminhoArquivo) {
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd/MM/yyyy");

        try (CSVReader reader = new CSVReader(new FileReader(caminhoArquivo))) {
            String[] linha;
            boolean primeiraLinha = true;

            while ((linha = reader.readNext()) != null) {
                if (primeiraLinha) {
                    primeiraLinha = false;
                    continue;
                }

                RegistroVacinacao registro = new RegistroVacinacao();
                registro.setMunicipio(linha[0]);
                registro.setEstado(linha[1]);
                registro.setVacina(linha[2]);
                registro.setDose(linha[3]);
                registro.setQuantidadeAplicada(Integer.parseInt(linha[4]));
                registro.setDataRegistro(LocalDate.parse(linha[5], formatter));

                repository.save(registro);
            }
        } catch (IOException | CsvValidationException e) {
            e.printStackTrace();
        }
    }

    public List<String> findAllEstados() {
        return repository.findEstadosDistinct();
    }

    public List<String> findAllVacinas() {
        return repository.findVacinasDistinct();
    }
}