const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Налаштування шаблонізатора Pug
app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

// Middleware для парсингу JSON у тілі POST/PUT-запитів
app.use(express.json());

// Імітація бази даних та лічильник ID
let tasks = [
  { id: 1, title: 'Ініціалізувати проєкт Express та Pug', completed: true },
  { id: 2, title: 'Реалізувати REST API маршрути для задач', completed: false },
  { id: 3, title: 'Протестувати запити у Postman', completed: false }
];
let nextId = 4;

// ================= REST API МАРШРУТИ =================

// GET /api/tasks — отримати весь список задач
app.get('/api/tasks', (req, res) => {
  res.status(200).json(tasks);
});

// POST /api/tasks — створити нову задачу
app.post('/api/tasks', (req, res) => {
  const { title } = req.body;
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ error: 'Поле title є обов’язковим' });
  }
  const newTask = {
    id: nextId++,
    title: title.trim(),
    completed: false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// PUT /api/tasks/:id — змінити статус completed на протилежний
app.put('/api/tasks/:id', (req, res) => {
  const taskId = Number(req.params.id);
  const task = tasks.find(t => t.id === taskId);
  if (!task) {
    return res.status(404).json({ error: `Задачу з ID ${taskId} не знайдено` });
  }
  task.completed = !task.completed;
  res.status(200).json(task);
});

// DELETE /api/tasks/:id — видалити задачу за ID
app.delete('/api/tasks/:id', (req, res) => {
  const taskId = Number(req.params.id);
  const index = tasks.findIndex(t => t.id === taskId);
  if (index === -1) {
    return res.status(404).json({ error: `Задачу з ID ${taskId} не знайдено` });
  }
  tasks.splice(index, 1);
  res.status(204).send();
});

// ================= UI МАРШРУТ (PUG) =================

app.get('/', (req, res) => {
  res.redirect('/tasks');
});

app.get('/tasks', (req, res) => {
  res.render('tasks', {
    pageTitle: 'Список справ (To-Do List)',
    tasks
  });
});

app.listen(PORT, () => {
  console.log(`Сервер запущено: http://localhost:${PORT}/tasks`);
});