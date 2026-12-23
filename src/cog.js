export const vDomain = (env) => list(env.COED)

export const isValid = (env, email) => 
    vDomain(env).includes(email.slice(email.indexOf("@") +1).toLowerCase());