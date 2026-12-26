import { verifyToken } from "@clerk/backend";
import  { isAuth, ldomain } from './cog.js';


const TTL = 5 * 60000
const emails = new Map();

export async function rtaff(c, next){
    const tok = c.req.header("Authorization")?.match(/^Bearer (.+)$/)?.[1];
    if (!tok) 
        return c.json({error: "You are not signed-in."}, 401)

    const userid = await verifyUser(c, next)
    if (!userid)
        return c.json({error: "Your session has expired."}, 401)

    const domains = ldomain(c.env)
    if (!domains.length)
        return c.json({error: "Improperly configured admin page."}, 403)

    const email = await verifyEmail(c.env, userid)
    if (!email || !isAuth(c.env, email)){
        const permit = domains.map((domain) => `@${domain}`).join(" or ")
        return c.json({error: "You are not authorized to perform this action."}, 403)
    }

    c.set("email", email)
    await next();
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