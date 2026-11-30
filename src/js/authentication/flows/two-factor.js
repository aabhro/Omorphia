import {postJSON} from '../shared.js';
export function verifySecondFactor({challengeId,code,method='totp'}={}, {url,fetch,signal}={}){if(!challengeId||!code)throw new TypeError('Challenge ID and verification code are required.');return postJSON(url,{challengeId,code,method},{fetch,signal});}
export function resendSecondFactor({challengeId,method='email'}={}, {url,fetch,signal}={}){if(!challengeId)throw new TypeError('Challenge ID is required.');return postJSON(url,{challengeId,method},{fetch,signal});}
export function disableSecondFactor({password,code}={}, {url,fetch,signal}={}){if(!password||!code)throw new TypeError('Password and verification code are required.');return postJSON(url,{password,code},{fetch,signal});}
