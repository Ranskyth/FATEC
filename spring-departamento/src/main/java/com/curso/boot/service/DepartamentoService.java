package com.curso.boot.service;

import java.util.List;

import com.curso.boot.demo_mvc_2026_02.domain.Departamento;

public interface DepartamentoService {

	void salvar(Departamento departamento);

	void editar(Departamento departamento);

	void excluir(Long id);

	Departamento buscarPorId(Long id);

	List<Departamento> buscarTodos();
}
