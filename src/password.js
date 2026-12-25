// 14347 is number of iterations this will be hashed to

export async function encrypt(password){
    const salt = crypto.getRandomValues(new Uint8Array(16))
    return [14347, encode(salt), encode(await derive(password, salt, 14347))].join(".")
}