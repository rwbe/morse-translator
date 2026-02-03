<div align="center">

# 📻 Morse Translator

**Modern, fast, and elegant Morse Code translator.**

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat-square&logo=typescript)](https://typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[Demo](https://morse-xl8.netlify.app) · [Report Bug](https://github.com/rwbe/morse-translator/issues) · [Request Feature](https://github.com/rwbe/morse-translator/issues)

<img src="public/previewLight-EN.png" alt="Morse Translator Preview" width="800" />

</div>

---

## ⚡ Features

| Feature                          | Description                         |
| -------------------------------- | ----------------------------------- |
| 🔄 **Bidirectional translation** | Text → Morse and Morse → Text       |
| 🔊 **Audio playback**            | Listen to morse code in real time   |
| 🗣️ **Text-to-Speech**            | Voice synthesis for translated text |
| 📖 **Interactive reference**     | Modal with all morse characters     |
| 🔍 **Smart search**              | Search by character or code         |
| 🌙 **Light/Dark Theme**          | Adapts to your preference           |
| 🌎 **Multilingual**              | Portuguese and English              |
| 📱 **Responsive**                | Works on any device                 |

---

## 🚀 Quick start

```bash
# Clone the repository
git clone https://github.com/rwbe/morse-translator.git
cd morse-translator

# Install dependencies
yarn install

# Start the development server
yarn dev
```

Access [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🏗️ Tech stack

- **Framework:** [Next.js 15](https://nextjs.org/) with App Router
- **Language:** [TypeScript](https://typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Components:** [Radix UI](https://radix-ui.com/) + [Lucide Icons](https://lucide.dev/)
- **Audio:** Web Audio API

---

## 🎯 How to use

### Basic translation

1. Type or paste text in the input field
2. The translation appears automatically in the output panel
3. Use the 🔄 button to reverse direction (Text ↔ Morse)

### Audio playback

- Click the 🔊 icon to listen to the morse code
- In Morse → Text mode, the button plays the morse audio
- In Text → Morse mode, the button uses voice synthesis

### Morse reference

1. Click the 📖 icon in the header
2. Browse categories: Letters, Numbers, Punctuation
3. Click any character to hear its code
4. Use search to find specific characters

---

## 🔤 Morse table

<details>
<summary><b>View complete table</b></summary>

| Letter | Morse  |     | Number |  Morse  |
| :----: | :----: | --- | :----: | :-----: |
|   A    |  `.-`  |     |   0    | `-----` |
|   B    | `-...` |     |   1    | `.----` |
|   C    | `-.-.` |     |   2    | `..---` |
|   D    | `-..`  |     |   3    | `...--` |
|   E    |  `.`   |     |   4    | `....-` |
|   F    | `..-.` |     |   5    | `.....` |
|   G    | `--.`  |     |   6    | `-....` |
|   H    | `....` |     |   7    | `--...` |
|   I    |  `..`  |     |   8    | `---..` |
|   J    | `.---` |     |   9    | `----.` |
|   K    | `-.-`  |     |        |         |
|   L    | `.-..` |     |        |         |
|   M    |  `--`  |     |        |         |
|   N    |  `-.`  |     |        |         |
|   O    | `---`  |     |        |         |
|   P    | `.--.` |     |        |         |
|   Q    | `--.-` |     |        |         |
|   R    | `.-.`  |     |        |         |
|   S    | `...`  |     |        |         |
|   T    |  `-`   |     |        |         |
|   U    | `..-`  |     |        |         |
|   V    | `...-` |     |        |         |
|   W    | `.--`  |     |        |         |
|   X    | `-..-` |     |        |         |
|   Y    | `-.--` |     |        |         |
|   Z    | `--..` |     |        |         |

</details>

---

## 🛠️ Available scripts

| Command      | Description                |
| ------------ | -------------------------- |
| `yarn dev`   | Starts development server  |
| `yarn build` | Generates production build |
| `yarn start` | Starts production server   |
| `yarn lint`  | Runs code linting          |

---

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the project
2. Create a branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -m 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Open a Pull Request

---

## 📄 License

This project is under the MIT license. See the [LICENSE](LICENSE) file for more details.

---

<div align="center">

**Made with ❤️ by [Rwbe](https://github.com/rwbe)**

[⬆ Back to top](#-morse-translator)

</div>
