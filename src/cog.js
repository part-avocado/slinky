const list = (value) => (value ?? "").split(",").map((s) => s.trim().toLowerCase().replace(/^[@.]/, "")).filter(Boolean);

export const vDomain = (env) => list(env.COED)
export const curls = (env) => list(env.COURL)
export const coname = (env) => list(env.CONAME)
export const ldomain = (env) => list(env.LOEN)

// allows wildcard for linkable domains
export const ad = (env) => ldomain(env).includes("*");

export function isVURL(env, url){
    const {prot, hn} = new URL(url);
    // ensure that this redirected URL uses https, and is allowed
    return prot === "https:" && ad(env) || ldomain(env).some((domain) => hn === domain || hn.endsWith(`.${domain}`))
}

// checks if email is authorised to perform this 
export const isAuth = (env, email) => 
    vDomain(env).includes(email.slice(email.indexOf("@") +1).toLowerCase());