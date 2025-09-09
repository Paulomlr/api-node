import fs from "node:fs/promises"
import { URL } from "node:url"

const DATABASE_PATH = new URL("db.json", import.meta.url).pathname

export class Database {
    #database = {}

    constructor() {
        fs.readFile(DATABASE_PATH, "utf-8")
            .then((data) => {
                this.#database = JSON.parse(data)
            })
            .catch(() => {
                this.#persist()
            })
    }

    #persist() {
        fs.writeFile(DATABASE_PATH, JSON.stringify(this.#database, null, 2))
    }

    insert(table, data) {
        if (Array.isArray(this.#database[table])) {
            this.#database[table].push(data)
        } else {
            this.#database[table] = [data]
        }
        this.#persist()
        return data
    }

    select(table, search = {}) {
        let data = this.#database[table] ?? [];
        if (search.title) {
            data = data.filter((row) => row.title.toLowerCase().includes(search.title.toLowerCase()));
        }
        if (search.description) {
            data = data.filter((row) => row.description.toLowerCase().includes(search.description.toLowerCase()));
        }
        return data;
    }

    update(table, id, data) {
        const index = this.#database[table]?.findIndex((row) => row.id === id);
        if (index > -1) {
            const current = this.#database[table][index];
            this.#database[table][index] = { ...current, ...data, updated_at: new Date() };
            this.#persist();
            return this.#database[table][index];
        }
        return null;
    }

    delete(table, id) {
        const index = this.#database[table]?.findIndex((row) => row.id === id);
        if (index > -1) {
            this.#database[table].splice(index, 1);
            this.#persist();
            return true;
        }
        return false;
    }
}