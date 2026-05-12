package com.imunidata.backend.repository;

import com.imunidata.backend.model.RegistroVacinacao;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RegistroVacinacaoRepository extends JpaRepository<RegistroVacinacao, Long> {

    List<RegistroVacinacao> findByVacina(String vacina);

    List<RegistroVacinacao> findByEstado(String estado);

    List<RegistroVacinacao> findByMunicipio(String municipio);

    @Query("SELECT r FROM RegistroVacinacao r WHERE r.vacina = :vacina AND r.estado = :estado")
    List<RegistroVacinacao> findByVacinaAndEstado(@Param("vacina") String vacina, @Param("estado") String estado);

    @Query("SELECT DISTINCT r.estado FROM RegistroVacinacao r")
    List<String> findEstadosDistinct();

    @Query("SELECT DISTINCT r.vacina FROM RegistroVacinacao r")
    List<String> findVacinasDistinct();
}