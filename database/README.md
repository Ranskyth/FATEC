# Configuração da Database - exemploinfra

Este README contém instruções para executar a database de duas formas: usando Docker Compose ou XAMPP no Windows.

## Opção 1: Docker Compose

### Pré-requisitos

- Docker e Docker Compose instalados

### Passo 1: Inicie o MySQL

```bash
docker-compose up -d
```

Isso iniciará um container MySQL na porta 3306.

### Passo 2: Execute o script SQL

Para executar o arquivo `database.sql`, use um dos seguintes métodos:

#### Método A: Usando MySQL CLI

```bash
docker exec -i <nome_do_container_mysql> mysql -u root < database.sql
```

#### Método B: Conectando ao MySQL e executando manualmente

```bash
docker exec -it <nome_do_container_mysql> mysql -u root
```

Dentro do MySQL CLI, copie e cole os comandos do arquivo `database.sql`.

#### Método C: Usando uma ferramenta gráfica (DBeaver, MySQL Workbench)

- Host: `localhost`
- Port: `3306`
- Username: `root`
- Password: (deixe em branco)

Depois abra e execute o arquivo `database.sql`.

### Verificar se está funcionando

```bash
docker exec -it <nome_do_container_mysql> mysql -u root -e "SHOW DATABASES;"
```

ou veja na ferramenta GUI usada(DBeaver, MySQL Workbench) com o comando: 

```bash
"SHOW DATABASE"
```

### Parar o container

```bash
docker-compose down
```

---

## Opção 2: XAMPP no Windows

### Pré-requisitos

- XAMPP instalado com MySQL iniciado

### Passo 1: Verificar se o MySQL está rodando

1. Abra o painel de controle do XAMPP
2. Clique em "Start" ao lado de MySQL
3. Verifique se a porta 3306 está listening (normalmente escuta em localhost:3306)

### Passo 2: Conectar ao MySQL

Você pode usar:

#### Opção A: phpMyAdmin (interface gráfica)

1. Acesse `http://localhost/phpmyadmin` no navegador
2. Faça login (geralmente em branco para usuário e senha)
3. Importe o arquivo `database.sql`:
   - Clique em "Importar"
   - Selecione o arquivo `database.sql`
   - Clique em "Executar"

#### Opção B: Linha de comando (CMD ou PowerShell)

```bash
cd "C:\xampp\mysql\bin"

mysql -u root

source C:\caminho\para\seu\database.sql
```

### Passo 3: Verificar as tabelas criadas

```sql
USE exemploinfra;
SHOW TABLES;
SELECT * FROM computador;
```

---

## 📝 Informações da Database

**Banco de dados:** `exemploinfra`  
**Usuário:** `alunoinfra`  
**Senha:** `Aluno123#@`  
**Tabela:** `computador`

### Dados na tabela

A tabela `computador` contém os seguintes itens:

- Placa mae
- Memoria
- Processador
- Placa de video
- Fonte
- Monitor
- Teclado
- Mouse

---

## 🔧 Conexão via PHP

Para conectar via PHP, use as credenciais:

```php
$servername = "localhost";
$username = "alunoinfra";
$password = "Aluno123#@";
$database = "exemploinfra";

$conn = new mysqli($servername, $username, $password, $database);

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$result = $conn->query("SELECT * FROM computador");
while($row = $result->fetch_assoc()) {
    echo $row["conteudo"] . "<br>";
}

$conn->close();
?>
```

---

## Notas Importantes

- **Docker Compose:** A senha de root está vazia

- **XAMPP:** Normalmente vem com senha vazia para o usuário root

- Para ambiente de produção, altere sempre as senhas padrão

- O arquivo `docker-compose.yml` mapeia a porta 3306 do container para a porta 3306 da máquina host

- caso use o __XAMPP__ mude o host de __127.0.0.1__ para __localhost__ 
