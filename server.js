const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Чтобы сервер мог читать JSON из тела запроса
app.use(express.json());

// Раздаём все файлы из текущей папки (index.html, style.css, script.js и т.д.)
app.use(express.static(__dirname));

// Обработка входа
app.post('/login', (req, res) => {
    const { login, password } = req.body;

    if (!login || !password) {
        return res.json({ success: false, message: 'Пустые данные' });
    }

    // Читаем текущих пользователей
    let users = [];
    const usersFile = path.join(__dirname, 'users.json');

    if (fs.existsSync(usersFile)) {
        try {
            users = JSON.parse(fs.readFileSync(usersFile, 'utf8'));
        } catch (e) {
            users = [];
        }
    }

    // Добавляем нового пользователя (пароль сохраняется обычным текстом)
    users.push({
        login: login,
        password: password,          // ← сохраняется как есть, без хеша
        date: new Date().toLocaleString()
    });

    // Записываем обратно в файл
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));

    console.log('Сохранён:', login, password);

    // Всегда отвечаем "успех", чтобы на фронте сработало
    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Сервер запущен: http://localhost:${PORT}`);
});