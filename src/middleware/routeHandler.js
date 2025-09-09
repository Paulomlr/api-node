import { routes } from "../routes/index.js";
import { Database } from "../database/database.js";
import url from "node:url";

const database = new Database();

export function routeHandler(req, res) {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const query = parsedUrl.query;

    const route = routes.find((route) => {
        if (typeof route.path === "string") {
            return route.method === req.method && route.path === pathname;
        } else {
            return route.method === req.method && route.path.test(pathname);
        }
    });

    if (route) {
        let params = {};
        if (typeof route.path !== "string") {
            const match = route.path.exec(pathname);
            if (match) {
                params.id = match[1];
            }
        }
        return route.controller({ req, res, database, params, query });
    }

    res.writeHead(404).end(JSON.stringify({ error: "Rota não encontrada" }));
}