# Calculadora Matemática

## 📑 Índice

1. [Instalação](#-instalação)
2. [Como Executar](#-como-executar)
3. [Funcionalidades](#-funcionalidades-principais)
4. [Estrutura do Projeto](#-estrutura-do-projeto)
5. [Como Começar](#-como-começar)
7. [Navegação](#-menu-de-navegação)
8. [Tecnologias](#-tecnologias)
9. [Compatibilidade](#-compatibilidade)
10. [Licença](#-licença)

---

## ✨ Características Principais

- **Juros Simples e Compostos**: Calcule juros com diferentes períodos
- **Equações**: Resolva equações de 1º e 2º grau
- **Inequações**: Solucione inequações de 1º e 2º grau
- **Operações com Conjuntos**: Union, interseção, diferença e complemento
- **Dashboard Interativo**: Acompanhe seu progresso e últimos cálculos
- **Sistema de Tema**: 5 cores além de modo escuro/claro
- **Histórico**: Acompanhe todos os cálculos realizados (até 50)
- **Interface Responsiva**: Funciona em desktop e dispositivos móveis
- **Sem Dependências**: Não utiliza frameworks frontend (não-SPA)
- **100% Offline**: Funciona completamente sem conexão à internet

---

## 📥 Instalação

### Pré-requisito: Git

Você precisa ter o Git instalado. Escolha uma das opções abaixo:

#### Opção 1: Instalar via WinGet (Windows)

Se você está no Windows 10/11 com **WinGet** instalado, execute:

```bash
winget install -e --id Git.Git
```

#### Opção 2: Baixar do Site Oficial

Acesse [git-scm.com](https://git-scm.com) e baixe o instalador para seu sistema operacional:

- **Windows:** Clique em "Download for Windows"
- **macOS:** Clique em "Download for macOS"
- **Linux:** Siga as instruções para sua distribuição

Execute o instalador e siga os passos padrão (clique "Next" até terminar).

### Clonar o Repositório

Após instalar o Git, abra o **Terminal** (Windows: `cmd` ou `PowerShell`, macOS/Linux: `Terminal`) e execute:

```bash
git clone https://github.com/Alex12Rodrigues/Site-para-contar-Juros-Equa-es-e-Inequa-es
cd FATEC/matematica/CalculadoraMatematica
```

Pronto! A aplicação está pronta para usar.

---

## 🚀 Como Executar

### Opção 1: Abrir Direto no Navegador (Mais Simples)

1. Navegue até a pasta do projeto: `FATEC/matematica/CalculadoraMatematica`
2. Clique duas vezes no arquivo **`dashboard.html`** (ou `index.html`)
3. A aplicação abrirá automaticamente no seu navegador padrão

### Opção 2: Usar um Servidor Local (Recomendado)

Se você tiver **Node.js** ou **Python** instalado, execute um dos comandos abaixo na pasta do projeto:

**Com Node.js:**

```bash
npx http-server
```

**Com Python 3:**

```bash
python -m http.server 8000
```

**Com Python 2:**

```bash
python -m SimpleHTTPServer 8000
```

Depois, abra seu navegador e acesse: `http://localhost:8000` (ou `http://localhost:3000` com Node.js)

### Opção 3: Usar o VS Code (Visual Studio Code)

Se você tem VS Code instalado:

1. Abra a pasta `CalculadoraMatematica` no VS Code
2. Instale a extensão **"Live Server"** (ícone de raio no painel esquerdo)
3. Clique com botão direito em `dashboard.html` e selecione **"Open with Live Server"**

---

## 📁 Estrutura do Projeto

```
CalculadoraMatematica/
├── index.html                  # Redirecionador para dashboard
├── dashboard.html              # Página inicial (dashboard)
├── juros.html                  # Calculadora de Juros
├── equacoes.html               # Resolvedor de Equações
├── inequacoes.html             # Resolvedor de Inequações
├── conjuntos.html              # Operações com Conjuntos
├── documentacao.html           # Documentação interativa
├── README.md                   # Este arquivo
├── GUIA.md                     # Guia completo de uso
├── REFERENCIA.md               # Referência rápida (cheat sheet)
├── assets/
│   ├── css/
│   │   ├── base.css            # Variáveis CSS, resets, tipografia
│   │   ├── layout.css          # Componentes, header, footer, grids
│   │   └── responsive.css      # Media queries e responsividade
│   └── js/
│       ├── theme.js            # Sistema de cores e modo escuro
│       ├── utils.js            # Funções utilitárias compartilhadas
│       ├── dashboard.js        # Lógica do dashboard
│       ├── juros.js            # Cálculos de juros
│       ├── equacoes.js         # Cálculos de equações
│       ├── inequacoes.js       # Cálculos de inequações
│       └── conjuntos.js        # Operações em conjuntos
└── (Desenvolvido para fins educacionais - FATEC)
```

## 🚀 Como Começar

1. Abra o arquivo `index.html` (ou `dashboard.html`) em um navegador
2. Você será redirecionado automaticamente ao Dashboard
3. Use o menu no topo para navegar entre as funcionalidades
4. Clique em **"?"** para acessar a documentação completa
5. Preencha os campos e clique em "Calcular"

## 🎨 Menu de Navegação

```
Dashboard → Juros → Equações → Inequações → Conjuntos → ? (Documentação)
```

### Opções de Tema

- **Cores:** 🔵 Azul | 🟣 Roxo | 🔴 Vermelho | 🟢 Verde | 🟠 Laranja
- **Modo:** 🌙 Escuro | ☀️ Claro

## ✨ Tecnologias

- **HTML5** com semântica
- **CSS3** com variáveis CSS e Grid
- **JavaScript Vanilla** sem dependências
- **LocalStorage** para persistência
- **Google Fonts** para tipografia

## 📊 Funcionalidades Principais

### Dashboard

- Visão geral das funcionalidades
- Estatísticas de uso
- Últimos 5 cálculos
- Acesso rápido a todos módulos

### Juros

- **Juros Simples:** J = C × i × t
- **Juros Compostos:** M = C × (1 + i)^t
- Suporta múltiplas unidades (dia, mês, ano)
- Histórico de cálculos

### Equações

- **1º Grau:** ax + b = 0
- **2º Grau:** ax² + bx + c = 0
- Cálculo automático de Delta
- Análise de raízes

### Inequações

- **1º Grau:** ax + b > 0 (com <, ≥, ≤)
- **2º Grau:** ax² + bx + c > 0
- Notação de intervalo
- Análise de sinais

### Conjuntos

- **União:** A ∪ B
- **Interseção:** A ∩ B
- **Diferença:** A − B
- **Complemento:** A′

### Sistema de Histórico

- Até 50 cálculos salvos
- Persistência em localStorage
- Sincronização entre abas
- Dashboard atualizado em tempo real

## 🔧 Validação e Segurança

Cada cálculo é validado para garantir:

- Valores numéricos válidos
- Coeficientes dentro de limites
- Restrições matemáticas (ex: a ≠ 0)
- Erros descritivos para o usuário

## 🌍 Compatibilidade

| Navegador       | Versão Mínima |
| --------------- | ------------- |
| Chrome/Chromium | 88+           |
| Firefox         | 85+           |
| Safari          | 14+           |
| Edge            | 88+           |

**Sistemas Operacionais:** Windows, macOS, Linux, Android, iOS

## 💾 Persistência de Dados

- ✅ Histórico salvo em **localStorage**
- ✅ Preferências de tema salvas
- ✅ Nenhum dado enviado para servidor
- ✅ 100% privado e local
- ℹ️ Limpar dados do navegador apaga histórico

## 📱 Responsividade

- **Desktop:** Layout otimizado
- **Tablet:** Adaptado para telas médias
- **Celular:** Totalmente funcional (< 768px)
- **Touch:** Suporte completo

## 🚀 Performance

- ⚡ Cálculos instantâneos (< 1ms)
- 📦 Sem dependências externas
- 🔒 Offline-first (sem internet necessária)
- 🎯 Bundle leve (~50KB total)

## 📝 Formatação Padrão

Todos os números são formatados automaticamente:

- **Separador decimal:** Vírgula (,)
- **Separador de milhares:** Ponto (.)
- **Casas decimais:** 2 (1.234,56)

## 📄 Licença

Desenvolvido em Abril de 2026 - FATEC Matemática

## 🙏 Agradecimentos

Desenvolvido como ferramenta educacional para:

- Cálculos financeiros
- Resolução de equações
- Análise de inequações
- Operações com conjuntos

---

**Versão:** 1.0  
**Desenvolvido com:** ❤️ Usando HTML, CSS e JavaScript
