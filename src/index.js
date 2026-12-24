import { Hono } from "hono";
import { msgPg } from "./page";
import { redir } from "./redirect";
const app = new Hono();

app.route("/", redir)
app.notFound((c) => msgPg(c, "missing"));

export default app;