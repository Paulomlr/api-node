export function update({ req, res, database, params }) {
    const { title, description } = req.body || {};
    const id = params.id;

    if (!title && !description) {
        return res.writeHead(400).end(JSON.stringify({ error: "Pelo menos title ou description deve ser fornecido" }));
    }

    const existingTask = database.select("tasks").find((task) => task.id === id);
    if (!existingTask) {
        return res.writeHead(404).end(JSON.stringify({ error: "Task não encontrada" }));
    }

    const updatedData = {};
    if (title) updatedData.title = title;
    if (description) updatedData.description = description;

    database.update("tasks", id, updatedData);

    return res.writeHead(204).end();
}