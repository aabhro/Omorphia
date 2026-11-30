import {postJSON} from '../shared.js';
export function startAccountRecovery({identifier,method='email'}={}, {url,fetch,signal}={}){if(!identifier)throw new TypeError('Account identifier is required.');return postJSON(url,{identifier,method},{fetch,signal});}
export function completeAccountRecovery({token,proof}={}, {url,fetch,signal}={}){if(!token||!proof)throw new TypeError('Recovery token and proof are required.');return postJSON(url,{token,proof},{fetch,signal});}
