export function list({ res, database, query }) {
    const search = {
        title: query.title,
        description: query.description,
    };

    const tasks = database.select("tasks", search);

    return res.end(JSON.stringify(tasks));
}