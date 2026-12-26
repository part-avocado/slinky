import { html } from "hono/html";
import {ad, coname, curls} from "./cog.js"

export function home(c){
    const host = new URL(c.req.url).host;
    const name = coname(c.env);
    return respond(c, 200, name, html`
        <h1>${host} is managed by ${name}</h1>
        <p>To view the official page, click <a href="https://partavocado.cc/">here</a>.</p>
        `)
}

const messages = {
    missing: [404, "404 Not Found", "Could not find requested resource. This resource may not exist."],
    paused: [404, "404 Not Found", "Could not find request resource. This resource previously existed, but has been temporarily paused for the time being."],
    expired: [410, "410 Gone", "Could not find requested resource. This resource previously existed, but is now expired."],
    unavailable: [503, "503 Service Unavailable", "This service is currently unavailable. Please try again later."],
    blocked: [410, "410 Gone", "Could not find requested resource. This resource is no longer valid."],
    error: [500, "500 Internal Server Error", "Something went wrong on our end. Please try again later."]
}

export function gatedpage(c, {password, sitekey, error, status}) {
    const title = password ? "This page is password-protected." : "This page uses Cloudflare Turnstile to prevent spam."
    return respond(c, status, title, html`
        <h1>${title}</h1>
        <form method="post" id="gate" ${password ? "" : html`data-auto`}>
            ${error ? html`<p class="error" role="alert">${error}</p>`: ""}
            ${password
                ? html`<label for="password">Password:</label>
                    <input id="password" name="password" type="password" required autofocus
                        autocomplete="off" maxlength="128">`
                : html`<p>You will be redirected automatically. This ususally takes a second.</p>`
            }
            ${sitekey
                ? html`<div class="cf-turnstile" data-sitekey="${sitekey}" data-callback="onTurnstilePass"></div>
                    <noscript><p class="error">Cloudflare Turnstile requires JavaScript to be enabled. Please enable JavaScript, then retry.</p></noscript>`
                : ""
            }
            <p><button>Go to link</button></p>
            </form>
        `, sitekey)
}

export function respond(c, status, title, content, turnstile = false) {
    const TS = "https://challenges.cloudflare.com"
    const home = curls(c.env)
    c.header("Content-Security-Policy", `
        default-src 'none'; 
        script-src 'self' ${TS};
        frame-src ${TS};
        connect-src 'self';
        style-src 'self' 'unsafe-inline';
        img-src data:;
        base-url 'none';
        frame-ancestors 'none'`
    );
    c.header("X-Content-Type-Options", "nosniff");
    c.header("X-Robots-Tag", "noindex")
    c.header("Cache-Control", "nostore")
    return c.html(html`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <title>${title}</title>
            <link rel="icon" href="/favicon.png">
            <link rel="stylesheet" href="/assets/css/site.css">
            ${turnstile
                ? html`<script src="/assets/js/gate.js"></script>
                <script src="${turnstile}/turnstile/v0/api.js" async defer></script>`
                : ""
            }
        </head>
        <body>
            <main>${content}</main>
            ${home 
                ? html`
                <hr><p>Go to <a href="${home}">home page</a></p>`
                : "" 
            }
        
        </body>
        </html>
        `, status)
}

export function msgPg(c, kind){
    const [status, title, text] = messages[kind];
    return respond(c, status, title, html`<h1>${title}</h1><p>${text}</p>`)
}