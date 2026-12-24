// easy switch that ensures that turnstile is at least partially well-configured
export const configured = (env) => Boolean(env.TURNSTILE_SITE_KEY && env.TURNSTILE_SECRET_KEY)