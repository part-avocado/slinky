import { Hono } from "hono";
import { home, msgPg } from "./page";
import { getAgent } from "./agents";
import { vturnstile, configured} from "./ts";

export const redir = new Hono();

redir.get("/", home);
