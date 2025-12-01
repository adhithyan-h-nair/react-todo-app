

# 📝 Todo App (React + Vite)

A simple and clean Todo application built using **React**, **Vite**, and **localStorage**.
This project was built step-by-step to practice fundamental React concepts such as components, props, state, lifting state up, conditional rendering, list rendering, effects, and persistence.

---

## 🚀 Features

* ➕ Add new todos
* ✔️ Mark todos as completed / undo
* ❌ Delete todos
* 💾 Automatically saves todos using **localStorage**
* 🎯 Clean component structure
* ⚡ Fast dev environment powered by **Vite**

---

## 🛠️ Tech Stack

* **React** (useState, useEffect)
* **Vite** (for fast dev server + build)
* **JavaScript (ES6+)**
* **localStorage** for persistent data

---

## 📂 Folder Structure

```
todo-app/
│
├── src/
│   ├── components/
│   │   ├── TodoInput.jsx
│   │   └── TodoList.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css (or your custom styles)
│
├── public/
│
├── package.json
└── README.md
```

---

## 🧠 React Concepts Used

* **useState** → store todos + input
* **useEffect** → persist todos to localStorage
* **Controlled components** → input field in TodoInput
* **Lifting state up** → App.jsx manages the todo list
* **Props** → passing handlers to children
* **List rendering** → `todos.map()`
* **Conditional classes** → completed vs not-completed
* **Functional updates** → safer state updates

---

## ▶️ How to Run the Project

### 1. Clone the repository

```bash
git clone https://github.com/your-username/todo-app.git
cd todo-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the dev server

```bash
npm run dev
```

Your app will run at:

```
http://localhost:5173/
```

---

## 📌 How It Works

### Adding a Todo

* The `TodoInput` component holds input text in state.
* When **Add** is clicked, it sends the text to `App.jsx` using `onAdd`.

### Updating Todos

`App.jsx` manages:

* Add
* Delete
* Toggle completed

### Persisting Todos

On every change, todos are saved to localStorage:

```js
useEffect(() => {
  localStorage.setItem("todos", JSON.stringify(todos));
}, [todos]);
```

They are loaded on page refresh using a **lazy initializer** in useState:

```js
const [todos, setTodos] = useState(() => {
  const raw = localStorage.getItem("todos");
  return raw ? JSON.parse(raw) : [];
});
```

---

## 📸 Screenshots (optional)

![Screenshot-Todo App](./scrnshot.png)
---

## 📌 Future Improvements

* ✏️ Edit todo text inline
* 🔍 Search bar
* 🏷 Filter: All / Active / Completed
* 🗂 Drag-and-drop (reorder tasks)
* 🌙 Dark mode
* 🎨 Better animations

---

## 🤝 Contributing

Pull requests are welcome!
If you want to contribute, feel free to fork this repo and submit improvements.

---

If you want, I can also generate:

✅ A nice **project thumbnail**
✅ A version with emojis removed
✅ A GitHub-friendly **LICENSE file**
✅ A **better description** based on your style
Just tell me!
