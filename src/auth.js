import { verifyToken } from "@clerk/backend";
import  { vDomain, isValid } from './cog.js';


const TTL = 5 * 60000
const emails = new Map();

async function vemail(env, userID) {
    // TODO: write ts
}