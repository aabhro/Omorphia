import {postJSON} from '../shared.js';
export function sendVerificationEmail({url,fetch,signal}={}){return postJSON(url,{}, {fetch,signal});}
export function verifyEmail(token,{url,fetch,signal}={}){if(!token)throw new TypeError('Verification token is required.');return postJSON(url,{token},{fetch,signal});}
