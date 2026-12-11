/*! Omorphia v2.0.0-rc.1 | MIT | https://github.com/aabhro/Omorphia */
import{f as r}from"./chunk-2LCR2YHD.js";var i=class{constructor({url:t,fetch:s,signal:l}={}){Object.assign(this,{url:t,fetch:s,signal:l})}list({cursor:t=null,limit:s=20}={}){return r(this.url,{cursor:t,limit:Math.max(1,Math.min(100,Number(s)||20))},this)}};export{i as a};
