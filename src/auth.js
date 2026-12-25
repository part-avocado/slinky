import { verifyToken } from "@clerk/backend";
import  { vDomain, isValid } from './cog.js';


const TTL = 5 * 60000
const emails = new Map();

export async function rtaff(c, next){
    const tok = c.req.header("Authorization")?.match(/^Bearer (.+)$/)?.[1];
    if (!tok) return c.json({error: "You are not signed-in."}, 401)
}

async function verifyUser(c, tok) {
    try{
        const session = await verifyToken(tok, {
            secretKey: c.env.CLERK_SECRET_KEY,
            jwtKey: c.env.CLERK_JWT_KEY,
            authorizedParties: [new URL(c.req.url).origin]
        })
        return session.sub;
    } catch (err) {
        return null;
    }
}


async function verifyEmail(env, userID){
    const kwn = emails.get(userID)
    if (kwn?.until > Date.now())
        return kwn.email;

    const response = await fetch(`https://api.clerk.com/v1/users/${encodeURIComponent(userID)}`, {
        headers: {Authorization: `Bearer ${env.CLERK_SECRET_KEY}`},
    })

    if (!response.ok) 
        throw new Error("Clerk user email lookup failed. Is it properly configured?")

    const user = await response.json()
    const primary = user.email_addresses.find(({id}) => id === user.primary_email_address_id)
    const email = primary?.verification?.status === "verified" ? primary.email_address : null

    emails.set(userID, {email, until:Date.now() + TTL})
    return email;
}