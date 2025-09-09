import { randomUUID } from "node:crypto";

export function create({ req, res, database }) {
    const { title, description } = req.body || {};

    if (!title || !description) {
        return res.writeHead(400).end(JSON.stringify({ error: "Title e description são obrigatórios" }));
    }

    const task = {
        id: randomUUID(),
        title,
        description,
        completed_at: null,
        created_at: new Date(),
        updated_at: new Date(),
    };

    database.insert("tasks", task);

    return res.writeHead(201).end(JSON.stringify(task));
}