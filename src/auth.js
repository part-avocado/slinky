import { verifyToken } from "@clerk/backend";
import  { vDomain, isValid } from './cog.js';


const TTL = 5 * 60000
const emails = new Map();

async function vemail(env, userID) {
    const kn = emails.get(userID)
    if (kn && kn.until > Date.now())
        return kn.email;
    const api = "https://api.clerk.com"
    const response = await fetch(`${api}/v1/users/${encodeURIComponent(userID)}`, {
        headers: {Authorization: `Bearer ${env.CLERK_SECRET_KEY}`},
    })
    if (!response.ok) throw new Error(`User lookup failed. ${response.status}`)
    const user = await response.json();
    const primary = user.email_addresses.find((e) => e.id === user.primary_email_address_id)
    const email = primary?.verification?.status === "verified" ? primary.email_address : null;
    emails.set(userID, {email, until: Date.now() + TTL})
    return email;
}