import { create } from 'domain';
import express from 'express';
import fs from 'fs';
import path from 'path';

const router = express.Router();
const dataFilePath = path.join(path.dirname(new URL(import.meta.url).pathname), '../data/tasks.json');
const readTasksFromFile = () => {
  const data = fs.readFileSync(dataFilePath, 'utf-8');
  return JSON.parse(data);
}
const writeTasksToFile = (tasks) => {
  fs.writeFileSync(dataFilePath, JSON.stringify(tasks, null, 2));
}
router.get('/tasks', (req, res) => {
    const tasks = readTasksFromFile();
    res.json(tasks);
});

router.post('/tasks', (req, res) => {
    const {title, description, priority} = req.body;
    if(!title || !description || !priority) {
        return res.status(400).json({error: 'Title, description, and priority are required'});
    }
    const tasks = readTasksFromFile();
    const newTask = {
        id: "Task -" + Date.now(),
        title,
        description,
        priority,
        createdAt: new Date().toISOString(),
        status: 'pending'
    };
    tasks.push(newTask);
    writeTasksToFile(tasks);
    res.status(201).json(newTask);
});

export default router;