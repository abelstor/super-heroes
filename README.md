# Super-Heroes

A web application to showcase some of the most well-known superheroes and villains in the Marvel universe. View individual character details, and save favorites to a personal list. All favorite data is persisted using **localStorage**.

Built with **React**, **Vite**, **TypeScript**, and styled with **Tailwind CSS**.

---

## 📖 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [Project Structure](#project-structure)
- [API Reference](#api-reference)
- [Storage](#storage)
- [License](#license)

---

## ✨ Features

- **Browse Marvel characters** – Fetches and displays a list of characters from the Marvel universe.
- **Character details** – Click on any character to see more detailed information (description, comics, series, etc.).
- **Favorites section** – Add characters to a favorites list and view them separately.
- **Persistent storage** – Favorites are saved in the browser's `localStorage`, so they remain after refreshing or closing the page.
- **Responsive design** – Fully responsive layout styled with Tailwind CSS.
- **Fast development** – Built with Vite for instant hot reloading and optimal performance.

---

## 🧰 Tech Stack

| Technology       | Purpose                          |
|------------------|----------------------------------|
| React            | UI library                       |
| Vite             | Build tool and dev server        |
| TypeScript       | Static type checking             |
| Tailwind CSS     | Utility-first styling framework  |
| localStorage     | Client-side persistence          |

---

## 🚀 Installation

Follow these steps to run the project locally:

```bash
# 1. Clone the repository
git clone https://github.com/abelstor/super-heroes.git

# 2. Navigate into the project folder
cd super-heroes

# 3. Edit the `.env` file with the environment variables based on the `.env.template` file

# 4. Install dependencies
npm install

# 5. Start the development server
npm run dev
```