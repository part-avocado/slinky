import { Hono } from "hono";
import { msgPg, home } from "./page";
const app = new Hono();

app.notFound((c) => msgPg(c, "missing"));

export default app;