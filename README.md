# SLinky (Short LINKY)
> [!Note]
> OwO wots this? This is basically a remake of the heavily vibe-glopped but pretty good [botnick/shortlink](https://github.com/botnick/shortlink) URL shortener for Cloudflare Workers. 

## Featureset:
- [ ] Deployable to Cloudflare Workers!
- [ ] Uses KV databases to store values quickly and efficiently
- [ ] A visually appealing and useful dashboard powered by Clerk (auth)
- [ ] CF Turnstile bot prevention
- [ ] cool load animation
- [ ] expiry
- [ ] pause
- [ ] per-country routing
- [ ] password-protected links
- [ ] UTM builder
- [ ] bulk importa
- [ ] send visitors from specific countries (ISO-3166) to different URLs; matched at the edge from request.cf.country, ahead of the per-OS targets. (quoted directly from https://github.com/botnick/shortlink) 
- [ ] No extra service, no cost. (quoted directly from https://github.com/botnick/shortlink)
- [ ] Cloudflare Analytics

## AI Usage Declaration
Some AI was used in the following files either for very repetitive or menial tasks. They are indicated by
```js
// begin AI usage section //
// end AI usage section //
```
or something similar.

- [src/agents.js](src/agents.js)
- [public/assets/js/countries.js](public/assets/js/countries.js)


## hey what the heck! why is there sudden loss of all progress?
I realized that I built this app like "wrong" in the sense that everything is probably wrong because I was using the old docs that are no longer supported, hence, hell, and time to rewrite everything!! yay!!! (I hate typescript, why must all docs now must be written in/for typescript grr)