// BEGIN AI REGION
const CONTINENTS = {
  Africa: `
    AO:pt BF:fr BI:rn,fr,en BJ:fr BW:en,tn CD:fr,ln,sw CF:fr,sg CG:fr CI:fr CM:fr,en CV:pt DJ:fr,ar
    DZ:ar,kab EG:ar EH:ar ER:ti,ar,en ET:am,om GA:fr GH:en GM:en GN:fr GQ:es,fr,pt GW:pt KE:sw,en
    KM:ar,fr LR:en LS:st,en LY:ar MA:ar,zgh MG:mg,fr ML:bm,fr MR:ar MU:en,fr,mfe MW:en,ny MZ:pt
    NA:en,af NE:ha,fr NG:en,ha,yo,ig RE:fr RW:rw,en,fr,sw SC:crs,en,fr SD:ar,en SH:en SL:en SN:fr,wo
    SO:so,ar SS:en,ar ST:pt SZ:en,ss TD:fr,ar TG:fr TN:ar TZ:sw,en UG:en,sw YT:fr ZA:en,zu,xh,af
    ZM:en ZW:en,sn,nd`,
  Antarctica: `
    AQ BV GS:en HM TF:fr`,
  Asia: `
    AE:ar AF:ps,fa AM:hy AZ:az BD:bn BH:ar BN:ms,en BT:dz CN:zh GE:ka HK:zh,en ID:id IL:he,ar
    IN:hi,en IO:en IQ:ar,ku IR:fa JO:ar JP:ja KG:ky,ru KH:km KP:ko KR:ko KW:ar KZ:kk,ru LA:lo LB:ar
    LK:si,ta MM:my MN:mn MO:zh,pt MV:dv MY:ms NP:ne OM:ar PH:fil,en PK:ur,en PS:ar QA:ar SA:ar
    SG:en,ms,zh,ta SY:ar TH:th TJ:tg TL:pt,tet TM:tk TR:tr TW:zh UZ:uz VN:vi YE:ar`,
  Europe: `
    AD:ca AL:sq AT:de AX:sv BA:bs,hr,sr BE:nl,fr,de BG:bg BY:be,ru CH:de,fr,it,rm CY:el,tr CZ:cs
    DE:de DK:da EE:et ES:es,ca,gl,eu FI:fi,sv FO:fo,da FR:fr GB:en GG:en GI:en GR:el HR:hr HU:hu
    IE:en,ga IM:en IS:is IT:it JE:en LI:de LT:lt LU:lb,fr,de LV:lv MC:fr MD:ro ME:cnr,sr MK:mk,sq
    MT:mt,en NL:nl NO:no PL:pl PT:pt RO:ro RS:sr RU:ru SE:sv SI:sl SJ:no SK:sk SM:it UA:uk VA:it`,
  "North America": `
    AG:en AI:en AW:nl,pap BB:en BL:fr BM:en BQ:nl,pap BS:en BZ:en,es CA:en,fr CR:es CU:es
    CW:nl,pap,en DM:en DO:es GD:en GL:kl,da GP:fr GT:es HN:es HT:ht,fr JM:en KN:en KY:en LC:en MF:fr
    MQ:fr MS:en MX:es NI:es PA:es PM:fr PR:es,en SV:es SX:nl,en TC:en TT:en US:en,es VC:en VG:en
    VI:en`,
  Oceania: `
    AS:en,sm AU:en CC:en,ms CK:en,rar CX:en FJ:en,fj,hif FM:en GU:en,ch KI:en,gil MH:mh,en MP:en,ch
    NC:fr NF:en NR:na,en NU:niu,en NZ:en,mi PF:fr,ty PG:en,tpi,ho PN:en PW:pau,en SB:en TK:tkl,en
    TO:to,en TV:tvl,en UM:en VU:bi,en,fr WF:fr WS:sm,en`,
  "South America": `
    AR:es BO:es,qu,ay BR:pt CL:es CO:es EC:es FK:en GF:fr GY:en PE:es,qu PY:es,gn SR:nl UY:es VE:es`,
};
const NICKNAMES = { AE: "UAE", GB: "UK Britain England Scotland Wales", NL: "Holland", US: "USA" };
// END AI REGION

const ctry = Object.entries(CONTINENTS).flatMap(([continent, list]) => 
  list.trim().split(/\s+/).map((entry) => {
    
  })
)