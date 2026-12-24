// Begin AI-Generated Region //
const BOTS =
  /bot\b|bot[/;_ -]|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|telegram|discord|embedly|curl|wget|python|java\/|go-http|axios|node-fetch|undici|headless|lighthouse|uptime|monitor/i;

const OSES = [
  ["iOS", /iphone|ipad|ipod/i],
  ["Android", /android/i],
  ["Windows", /windows/i],
  ["macOS", /mac os x|macintosh/i],
  ["ChromeOS", /cros/i],
  ["Linux", /linux/i],
];

const BROWSERS = [
  ["Edge", /edg(e|a|ios)?\//i],
  ["Opera", /opr\/|opera/i],
  ["Samsung Internet", /samsungbrowser/i],
  ["Firefox", /firefox|fxios/i],
  ["Chrome", /chrome|crios/i],
  ["Safari", /safari/i],
];

// End AI-Generated Region //

export function getAgent(ua = ""){
    const os = match(OSES, ua)
    const ipad = /ipad|tablet/i.test(ua) || (os === "Android" && !/mobile/i.test(ua))
    const phone = !ipad && (os === "iOS" || os === "Android" || /mobile/i.test(ua))
    return {
        os,
        browser: match(BROWSERS, ua),
        device: ipad ? "iPad" : phone ? "Phone" : "Desktop",
        bot: ua || BOTS.test(ua)
    }
}