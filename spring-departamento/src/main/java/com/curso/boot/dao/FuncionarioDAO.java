package com.curso.boot.dao;

import java.util.List;

import com.curso.boot.demo_mvc_2026_02.domain.Funcionario;

public interface FuncionarioDAO {

    void save(Funcionario funcionario);

    void update(Funcionario funcionario);

    void delete(Long id);

    Funcionario findById(Long id);

    List<Funcionario> findAll();

}
