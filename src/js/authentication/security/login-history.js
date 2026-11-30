import {postJSON} from '../shared.js';
export class LoginHistory{constructor({url,fetch,signal}={}){Object.assign(this,{url,fetch,signal});}list({cursor=null,limit=20}={}){return postJSON(this.url,{cursor,limit:Math.max(1,Math.min(100,Number(limit)||20))},this);}}
