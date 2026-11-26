package com.curso.boot.dao;

import java.util.List;

import com.curso.boot.demo_mvc_2026_02.domain.Departamento;

public interface DepartamentoDAO {

    void save(Departamento departamento);

    void update(Departamento departamento);

    void delete(Long id);

    Departamento findById(Long id);

    List<Departamento> findAll();
    
}
