package com.curso.boot.service;

import java.util.List;
import com.curso.boot.demo_mvc_2026_02.domain.Cargo;

public interface CargoService {

    void salvar(Cargo cargo);

    void editar(Cargo cargo);

    void excluir(Long id);

    Cargo buscarPorId(Long id);

    List<Cargo> buscarTodos();
}
