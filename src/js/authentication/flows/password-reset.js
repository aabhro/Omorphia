import {postJSON} from '../shared.js';
export function requestPasswordReset(email,{url,fetch,signal}={}){if(!email)throw new TypeError('Email is required.');return postJSON(url,{email:String(email).trim()},{fetch,signal});}
export function confirmPasswordReset({token,password},{url,fetch,signal}={}){if(!token||!password)throw new TypeError('Reset token and new password are required.');return postJSON(url,{token,password},{fetch,signal});}
