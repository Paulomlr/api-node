import { create } from "../controllers/tasks/create.js";
import { list } from "../controllers/tasks/list.js";
import { update } from "../controllers/tasks/update.js";
import { remove } from "../controllers/tasks/delete.js";
import { complete } from "../controllers/tasks/complete.js";

export const tasks = [
    {
        method: "POST",
        path: "/tasks",
        controller: create,
    },
    {
        method: "GET",
        path: "/tasks",
        controller: list,
    },
    {
        method: "PUT",
        path: /^\/tasks\/([^\/]+)$/,
        controller: update,
    },
    {
        method: "DELETE",
        path: /^\/tasks\/([^\/]+)$/,
        controller: remove,
    },
    {
        method: "PATCH",
        path: /^\/tasks\/([^\/]+)\/complete$/,
        controller: complete,
    },
];