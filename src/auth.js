import { verifyToken } from "@clerk/backend";
import  { vDomain, isValid } from './cog.js';


const TTL = 5 * 60000
const emails = new Map();

export async function rtaff(c, next){
    const tok = c.req.header("Authorization")?.match(/^Bearer (.+)$/)?.[1];
    if (!tok)
        return c.json({error: "You are not signed-in."}, 401)

    let claims;
    try {
        claims = await verifyToken(tok, {
            secretKey: c.env.CLERK_SECRET_KEY,
            jwtKey: c.env.CLERK_JWT_KEY,
            authorizedParties: [new URL(c.req.url).origin],
        })
    } catch (err) {
        return c.json({error: "Your session has ended."}, 401)
    }

    const dom = vDomain(c.env)
    if (!dom.length) {
        return c.json({error: "There is no valid staff"})
    }

    const em = await vemail(c.env, claims.sub);
    if (!email || !isValid(c.env, emails)) {
        const allowed = domains.map((d) => `@${d}`).join(" or ")
        return c.json({ error: "This domain does not have access."}, 403)
    }
    c.set('email', email)
    await next();
}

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