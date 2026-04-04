-- Active: 1775158790262@@127.0.0.1@3306
CREATE DATABASE exemploinfra;

CREATE USER 'alunoinfra' @'%' IDENTIFIED BY 'Aluno123#@';

GRANT ALL ON exemploinfra.* TO 'alunoinfra' @'%';

SHOW DATABASES;
USE exemploinfra;

CREATE TABLE computador (
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    conteudo VARCHAR(255)
);


INSERT INTO
    computador (conteudo)
VALUES ("Placa mae"),
    ("Memoria"),
    ("Processador"),
    ("Placa de video"),
    ("fonte"),
    ("Monitor"),
    ("Teclado"),
    ("Mouse");

SELECT * FROM computador;