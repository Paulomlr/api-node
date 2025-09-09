export function complete({ res, database, params }) {
    const id = params.id;

    const existingTask = database.select("tasks").find((task) => task.id === id);
    if (!existingTask) {
        return res.writeHead(404).end(JSON.stringify({ error: "Task não encontrada" }));
    }

    const completed_at = existingTask.completed_at ? null : new Date();

    database.update("tasks", id, { completed_at });

    return res.writeHead(204).end();
}