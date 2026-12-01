/*! Omorphia v1.5.0 | MIT | https://github.com/aabhro/Omorphia */
import{e as r}from"../../chunks/chunk-T6NJUVXX.js";import"../../chunks/chunk-KV424F3Z.js";var i=class{constructor({url:t,fetch:s,signal:l}={}){Object.assign(this,{url:t,fetch:s,signal:l})}list({cursor:t=null,limit:s=20}={}){return r(this.url,{cursor:t,limit:Math.max(1,Math.min(100,Number(s)||20))},this)}};export{i as LoginHistory};
