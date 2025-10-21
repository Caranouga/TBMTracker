import express from "express";
import { router } from "express-file-routing";
import path from "path";
import loadUsers from "./managers/user_manager";
import loadClients from "./managers/client_manager";
import { UserType } from "./types/UserType";
import { ClientType } from "./types/ClientType";

const app = express();

const PORT = 8080;

const users: UserType[] = await loadUsers();
const clients: ClientType[] = await loadClients();

clients.forEach(async (client) => {
    app.use(`/${client.id}`, await router({
        directory: path.join(import.meta.dirname, "routes")
    }));
});

app.listen(PORT);

export { users, clients };