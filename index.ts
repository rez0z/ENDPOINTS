import express, { Request, Response } from 'express';

const app = express();
app.use(express.json());

type User = {
    id: number;
    login: string;
    name: string;
    email: string;
};

const mockUsers: User[] = [
    { id: 1, login: "ivan_petrov", name: "Иван Петров", email: "ivan@example.com" },
    { id: 2, login: "maria_sidorova", name: "Мария Сидорова", email: "maria@example.com" },
    { id: 3, login: "alex_smirnov", name: "Алексей Смирнов", email: "alex@example.com" }
];

app.get('/users', (req: Request, res: Response) => {
    if (mockUsers.length === 0) {
        return res.status(404).json({ error: "Пользователей еще нет" });
    }
    res.json(mockUsers);
});

app.get('/users/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const user = mockUsers.find(u => u.id === id);
    
    if (!user) {
        return res.status(404).json({ error: "Пользователь не найден" });
    }
    res.json(user);
});

app.get('/users/login/:login', (req: Request, res: Response) => {
    const login = req.params.login;
    const user = mockUsers.find(u => u.login === login);
    
    if (!user) {
        return res.status(404).json({ error: "Пользователь не найден" });
    }
    res.json(user);
});

app.delete('/users/delete/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const userIndex = mockUsers.findIndex(u => u.id === id);
    
    if (userIndex === -1) {
        return res.status(404).json({ error: "Пользователь не найден" });
    }
    
    const user = mockUsers[userIndex];
    mockUsers.splice(userIndex, 1);
    res.json({ message: `Пользователь @${user.login} успешно удален` });
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
