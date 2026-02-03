<div align="center">

# 📻 Morse Translator

**Tradutor de Código Morse moderno, rápido e elegante.**

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat-square&logo=typescript)](https://typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[Demo](https://morse-xl8.netlify.app) · [Reportar Bug](https://github.com/rwbe/morse-translator/issues) · [Sugerir Feature](https://github.com/rwbe/morse-translator/issues)

<img src="public/previewLight-PT.png" alt="Morse Translator Preview" width="800" />

</div>

---

## ⚡ Features

| Feature                      | Descrição                             |
| ---------------------------- | ------------------------------------- |
| 🔄 **Tradução bidirecional** | Texto → Morse e Morse → Texto         |
| 🔊 **Reprodução de áudio**   | Ouça o código morse em tempo real     |
| 🗣️ **Text-to-Speech**        | Síntese de voz para o texto traduzido |
| 📖 **Referência interativa** | Modal com todos os caracteres morse   |
| 🔍 **Busca inteligente**     | Pesquise por caractere ou código      |
| 🌙 **Tema Claro/Escuro**     | Adapta-se à sua preferência           |
| 🌎 **Multilíngue**           | Português e Inglês                    |
| 📱 **Responsivo**            | Funciona em qualquer dispositivo      |

---

## 🚀 Quick start

```bash
# Clone o repositório
git clone https://github.com/rwbe/morse-translator.git
cd morse-translator

# Instale as dependências
yarn install

# Inicie o servidor de desenvolvimento
yarn dev
```

Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

---

## 🏗️ Tech stack

- **Framework:** [Next.js 15](https://nextjs.org/) com App Router
- **Linguagem:** [TypeScript](https://typescriptlang.org/)
- **Estilização:** [Tailwind CSS](https://tailwindcss.com/)
- **Componentes:** [Radix UI](https://radix-ui.com/) + [Lucide Icons](https://lucide.dev/)
- **Áudio:** Web Audio API

---

## 🎯 Como usar

### Tradução básica

1. Digite ou cole texto no campo de entrada
2. A tradução aparece automaticamente no painel de saída
3. Use o botão 🔄 para inverter a direção (Texto ↔ Morse)

### Reprodução de áudio

- Clique no ícone 🔊 para ouvir o código morse
- No modo Morse → Texto, o botão reproduz o áudio morse
- No modo Texto → Morse, o botão usa síntese de voz

### Referência morse

1. Clique no ícone 📖 no header
2. Navegue por categorias: Letras, Números, Pontuação
3. Clique em qualquer caractere para ouvir seu código
4. Use a busca para encontrar caracteres específicos

---

## 🔤 Tabela morse

<details>
<summary><b>Ver tabela completa</b></summary>

| Letra | Morse  |     | Número |  Morse  |
| :---: | :----: | --- | :----: | :-----: |
|   A   |  `.-`  |     |   0    | `-----` |
|   B   | `-...` |     |   1    | `.----` |
|   C   | `-.-.` |     |   2    | `..---` |
|   D   | `-..`  |     |   3    | `...--` |
|   E   |  `.`   |     |   4    | `....-` |
|   F   | `..-.` |     |   5    | `.....` |
|   G   | `--.`  |     |   6    | `-....` |
|   H   | `....` |     |   7    | `--...` |
|   I   |  `..`  |     |   8    | `---..` |
|   J   | `.---` |     |   9    | `----.` |
|   K   | `-.-`  |     |        |         |
|   L   | `.-..` |     |        |         |
|   M   |  `--`  |     |        |         |
|   N   |  `-.`  |     |        |         |
|   O   | `---`  |     |        |         |
|   P   | `.--.` |     |        |         |
|   Q   | `--.-` |     |        |         |
|   R   | `.-.`  |     |        |         |
|   S   | `...`  |     |        |         |
|   T   |  `-`   |     |        |         |
|   U   | `..-`  |     |        |         |
|   V   | `...-` |     |        |         |
|   W   | `.--`  |     |        |         |
|   X   | `-..-` |     |        |         |
|   Y   | `-.--` |     |        |         |
|   Z   | `--..` |     |        |         |

</details>

---

## 🛠️ Scripts disponíveis

| Comando      | Descrição                          |
| ------------ | ---------------------------------- |
| `yarn dev`   | Inicia servidor de desenvolvimento |
| `yarn build` | Gera build de produção             |
| `yarn start` | Inicia servidor de produção        |
| `yarn lint`  | Executa linting do código          |

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

1. Fazer fork do projeto
2. Criar uma branch (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Add nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abrir um Pull Request

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

<div align="center">

**Feito com ❤️ por [Rwbe](https://github.com/rwbe)**

[⬆ Voltar ao topo](#-morse-translator)

</div>
