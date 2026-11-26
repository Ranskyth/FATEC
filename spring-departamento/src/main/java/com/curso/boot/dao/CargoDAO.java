package com.curso.boot.dao;

import java.util.List;
import com.curso.boot.demo_mvc_2026_02.domain.Cargo;

public interface CargoDAO {

    void save(Cargo cargo);

    void update(Cargo cargo);

    void delete(Long id);

    Cargo findById(Long id);

    List<Cargo> findAll();
}
