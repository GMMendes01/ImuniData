package com.imunidata.backend.controller;

import com.imunidata.backend.model.RegistroVacinacao;
import com.imunidata.backend.service.RegistroVacinacaoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/vacinacao")
@CrossOrigin(origins = "http://localhost:3000")
public class RegistroVacinacaoController {

    @Autowired
    private RegistroVacinacaoService service;

    @GetMapping
    public ResponseEntity<List<RegistroVacinacao>> getAll(
            @RequestParam(required = false) String vacina,
            @RequestParam(required = false) String estado) {

        List<RegistroVacinacao> registros;

        if (vacina != null && !vacina.isEmpty()) {
            registros = service.findByVacina(vacina);
        } else if (estado != null && !estado.isEmpty()) {
            registros = service.findByEstado(estado);
        } else {
            registros = service.findAll();
        }

        return ResponseEntity.ok(registros);
    }

    @GetMapping("/{id}")
    public ResponseEntity<RegistroVacinacao> getById(@PathVariable Long id) {
        Optional<RegistroVacinacao> registro = service.findById(id);
        return registro.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<RegistroVacinacao> create(@RequestBody RegistroVacinacao registro) {
        RegistroVacinacao saved = service.save(registro);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<RegistroVacinacao> update(@PathVariable Long id, @RequestBody RegistroVacinacao registro) {
        RegistroVacinacao updated = service.update(id, registro);
        if (updated != null) {
            return ResponseEntity.ok(updated);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (service.findById(id).isPresent()) {
            service.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/estados")
    public ResponseEntity<List<String>> getEstados() {
        return ResponseEntity.ok(service.findAllEstados());
    }

    @GetMapping("/vacinas")
    public ResponseEntity<List<String>> getVacinas() {
        return ResponseEntity.ok(service.findAllVacinas());
    }
}