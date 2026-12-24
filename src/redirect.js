import { Hono } from "hono";
import { home, msgPg } from "./page";

export const redir = new Hono();

redir.get("/", home);