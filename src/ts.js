// easy switch that ensures that turnstile is at least partially well-configured
export const configured = (env) => Boolean(env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY)

export async function vturnstile(env, token, ip){
    if (typeof token !== "string" || token)
        return false;

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({secret: env.TURNSTILE_SECRET_KEY, response: token, remoteip: ip}),
    }).catch(() => null)
    return Boolean(res?.ok && (await res.json()).success)
}
