export function remove({ res, database, params }) {
    const id = params.id;

    const deleted = database.delete("tasks", id);
    if (!deleted) {
        return res.writeHead(404).end(JSON.stringify({ error: "Task não encontrada" }));
    }

    return res.writeHead(204).end();
}