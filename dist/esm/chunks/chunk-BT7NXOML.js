/*! Omorphia v2.0.0-rc.1 | MIT | https://github.com/aabhro/Omorphia */
var e=new Set(["http:","https:","mailto:","tel:"]);function n(o,r=globalThis.document?.baseURI||"https://localhost/"){try{let t=new URL(String(o??"").trim(),r);return!e.has(t.protocol)||t.username||t.password||(t.protocol==="mailto:"||t.protocol==="tel:")&&!t.pathname?"":t.href}catch{return""}}export{n as a};
