import { Hono } from "hono";
import { home, msgPg } from "./page";
import { getAgent } from "./agents";

export const redir = new Hono();

redir.get("/", home);