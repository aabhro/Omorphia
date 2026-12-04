import { define, h, emit, bool, uid } from '../core/dom.js';
import { assessPasswordStrength } from './security/password-strength.js';
import { passkey } from './methods/passkey.js';
import { verifySecondFactor, resendSecondFactor } from './flows/two-factor.js';

const text = (node, value) => { if (node) node.textContent = value; };
const safeEndpoint = (value) => {
  if (!value) return '';
  const url = new URL(value, globalThis.location?.href || 'https://localhost/');
  if (globalThis.location && url.origin !== location.origin && url.protocol !== 'https:') throw new TypeError('Cross-origin authentication endpoints must use HTTPS.');
  return url.href;
};

export class UIAuthPassword extends HTMLElement {
  static observedAttributes = ['label','placeholder','name','autocomplete','required','disabled','minlength','maxlength'];
  connectedCallback() {
    if (this.input) return;
    this._inputId=uid('ui-auth-password');
    this.labelNode = h('label',{class:'ui-auth-label',for:this._inputId,text:this.getAttribute('label')||'Password'});
    this.input = h('input',{id:this._inputId,class:'ui-auth-control',type:'password',name:this.getAttribute('name')||'password',placeholder:this.getAttribute('placeholder')||'Enter a strong password',autocomplete:this.getAttribute('autocomplete')||'new-password',required:bool(this,'required'),minlength:this.getAttribute('minlength')||'8',maxlength:this.getAttribute('maxlength')||'128','aria-label':this.getAttribute('label')||'Password'});
    this.reveal = h('button',{type:'button',class:'ui-auth-icon-button','aria-label':'Show password',text:'Show'});
    this.generate = h('button',{type:'button',class:'ui-auth-text-button',text:'Generate'});
    this.copy = h('button',{type:'button',class:'ui-auth-text-button',text:'Copy'});
    this.meter = h('div',{class:'ui-auth-meter','aria-hidden':'true'},h('span'));
    this.strengthLabel = h('div',{class:'ui-auth-strength-label','aria-live':'polite',text:'Use at least 12 characters for a stronger password.'});
    this.checks = h('ul',{class:'ui-auth-rules'});
    const row=h('div',{class:'ui-auth-input-row'},this.input,this.reveal);
    const actions=h('div',{class:'ui-auth-actions'},this.generate,this.copy);
    this.append(this.labelNode,row,actions,this.meter,this.strengthLabel,this.checks);
    this.input.addEventListener('input',()=>this.update(true));
    this.input.addEventListener('change',()=>emit(this,'ui-change',{value:this.value,strength:assessPasswordStrength(this.value)}));
    this.input.addEventListener('blur',()=>this.update(false));
    this.reveal.addEventListener('click',()=>this.setVisible(this.input.type==='password'));
    this.generate.addEventListener('click',()=>this.generatePassword());
    this.copy.addEventListener('click',()=>this.copyPassword());
    this.update(false); this.syncDisabled();
  }
  attributeChangedCallback(name,oldValue,value){if(!this.input||oldValue===value)return;if(name==='disabled')this.syncDisabled();else if(name==='label'){this.labelNode.textContent=value||'Password';this.input.setAttribute('aria-label',value||'Password');}else if(name==='placeholder')this.input.placeholder=value||'';else if(name==='required'||name==='minlength'||name==='maxlength'||name==='autocomplete'||name==='name') {if(value==null)this.input.removeAttribute(name);else this.input.setAttribute(name,value||'');}}
  get value(){return this.input?.value||'';} set value(v){if(this.input){this.input.value=String(v??'');this.update(false);}}
  get disabled(){return bool(this,'disabled');} set disabled(v){this.toggleAttribute('disabled',!!v);}
  setVisible(visible){if(!this.input)return;this.input.type=visible?'text':'password';this.reveal.textContent=visible?'Hide':'Show';this.reveal.setAttribute('aria-label',visible?'Hide password':'Show password');this.reveal.setAttribute('aria-pressed',String(!!visible));}
  generatePassword(){const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*';const bytes=crypto.getRandomValues(new Uint8Array(24));this.value=Array.from(bytes,b=>alphabet[b&63]).join('');this.input.focus();emit(this,'ui-auth-generate',{value:this.value});}
  async copyPassword(){if(!this.value)return;try{await navigator.clipboard.writeText(this.value);text(this.copy,'Copied');emit(this,'ui-auth-copy',{value:this.value});}catch{ text(this.copy,'Copy unavailable'); } }
  update(notify){const result=assessPasswordStrength(this.value,{minLength:Number(this.getAttribute('minlength')||12)});this.meter.style.setProperty('--ui-auth-strength',String(result.score/result.maxScore*100)+'%');this.meter.dataset.level=result.level;this.strengthLabel.textContent=this.value?result.level[0].toUpperCase()+result.level.slice(1)+' password · '+result.score+'/7 checks':'Use at least 12 characters for a stronger password.';const labels={length:'At least '+(this.getAttribute('minlength')||12)+' characters',lowercase:'Lowercase letter',uppercase:'Uppercase letter',number:'Number',symbol:'Symbol',notCommon:'Not a commonly used password',notRepeated:'Avoid repeated characters'};this.checks.replaceChildren(...Object.entries(result.checks).map(([key,valid])=>h('li',{class:valid?'is-valid':'', 'data-valid':String(valid)},h('span',{class:'ui-auth-rule-mark',text:valid?'✓':'·'}),labels[key])));if(notify)emit(this,'ui-input',{value:this.value,strength:result});}
  syncDisabled(){if(!this.input)return;for(const el of [this.input,this.reveal,this.generate,this.copy])el.disabled=this.disabled;this.toggleAttribute('aria-disabled',this.disabled);}
  focus(options){this.input?.focus(options);} checkValidity(){return this.input?.checkValidity()??true;} reportValidity(){return this.input?.reportValidity()??true;}
}

export class UIAuthEmail extends HTMLElement {
  static observedAttributes=['label','placeholder','name','required','disabled'];
  connectedCallback(){if(this.input)return;this._inputId=uid('ui-auth-email');this.labelNode=h('label',{class:'ui-auth-label',for:this._inputId,text:this.getAttribute('label')||'Email address'});this.input=h('input',{id:this._inputId,class:'ui-auth-control',type:'email',name:this.getAttribute('name')||'email',placeholder:this.getAttribute('placeholder')||'you@example.com',autocomplete:'email',required:bool(this,'required'),disabled:bool(this,'disabled'),'aria-label':this.getAttribute('label')||'Email address'});this.status=h('div',{class:'ui-auth-status','aria-live':'polite'});this.suggestion=h('button',{type:'button',class:'ui-auth-suggestion',hidden:true});this.append(this.labelNode,this.input,this.status,this.suggestion);this.input.addEventListener('input',()=>this.validate());this.input.addEventListener('blur',()=>{this.input.value=this.value.trim();this.validate();emit(this,'ui-change',{value:this.value});});this.suggestion.addEventListener('click',()=>{this.input.value=this.suggestion.dataset.value||'';this.suggestion.hidden=true;this.validate();emit(this,'ui-change',{value:this.value});});this.validate();}
  get value(){return this.input?.value.trim()||'';}set value(v){if(this.input){this.input.value=String(v??'');this.validate();}}
  get disabled(){return bool(this,'disabled');}set disabled(v){this.toggleAttribute('disabled',!!v);}
  validate(){if(!this.input)return;const value=this.value;this.suggestion.hidden=true;if(!value){text(this.status,'');return;}if(!this.input.validity.valid){text(this.status,'Enter a valid email address.');this.status.dataset.state='error';return;}const [local,domain]=value.split('@');const fixes={ 'gmial.com':'gmail.com','gmal.com':'gmail.com','gmai.com':'gmail.com','yaho.com':'yahoo.com','hotmal.com':'hotmail.com','outlok.com':'outlook.com' };if(fixes[domain?.toLowerCase()]){const corrected=local+'@'+fixes[domain.toLowerCase()];this.suggestion.dataset.value=corrected;this.suggestion.textContent='Did you mean '+corrected+'?';this.suggestion.hidden=false;text(this.status,'Check the email domain.');this.status.dataset.state='warning';}else{text(this.status,'Email format looks valid.');this.status.dataset.state='success';}emit(this,'ui-input',{value});}
  attributeChangedCallback(name,oldValue,value){if(!this.input||oldValue===value)return;if(name==='disabled'||name==='required')this.input[name]=this.hasAttribute(name);else if(name==='label'){this.labelNode.textContent=value||'Email address';this.input.setAttribute('aria-label',value||'Email address');}else if(name==='placeholder')this.input.placeholder=value||'';else if(name==='name')this.input.name=value||'email';}
  focus(options){this.input?.focus(options);}checkValidity(){return this.input?.checkValidity()??true;}reportValidity(){return this.input?.reportValidity()??true;}
}

export class UIAuthUsername extends HTMLElement {
  static observedAttributes=['label','placeholder','name','minlength','maxlength','availability-url','disabled'];
  connectedCallback(){if(this.input)return;this._inputId=uid('ui-auth-username');this.labelNode=h('label',{class:'ui-auth-label',for:this._inputId,text:this.getAttribute('label')||'Username'});this.input=h('input',{id:this._inputId,class:'ui-auth-control',type:'text',name:this.getAttribute('name')||'username',placeholder:this.getAttribute('placeholder')||'Choose a username',autocomplete:'username',minlength:this.getAttribute('minlength')||'3',maxlength:this.getAttribute('maxlength')||'24',pattern:'[A-Za-z0-9_-]+','aria-label':this.getAttribute('label')||'Username'});this.status=h('div',{class:'ui-auth-status','aria-live':'polite'});this.rules=h('div',{class:'ui-auth-hint',text:'3–24 characters · letters, numbers, underscores or hyphens'});this.append(this.labelNode,this.input,this.status,this.rules);this.syncRules();this.input.addEventListener('input',()=>this.validate());this.input.addEventListener('change',()=>emit(this,'ui-change',{value:this.value}));this.input.addEventListener('blur',()=>this.checkAvailability());this.syncDisabled();}
  disconnectedCallback(){clearTimeout(this.timer);this.controller?.abort();this.controller=null;}
  attributeChangedCallback(name,oldValue,value){if(!this.input||oldValue===value)return;if(name==='disabled'){if(this.disabled){clearTimeout(this.timer);this.controller?.abort();}this.syncDisabled();}else if(name==='availability-url'){clearTimeout(this.timer);this.controller?.abort();this.validate();}else if(name==='label'){this.labelNode.textContent=value||'Username';this.input.setAttribute('aria-label',value||'Username');}else if(name==='placeholder')this.input.placeholder=value||'';else if(name==='name')this.input.name=value||'username';else if(name==='minlength'||name==='maxlength'){this.syncRules();this.validate();}}
  get value(){return this.input?.value.trim()||'';}set value(v){if(this.input){this.input.value=String(v??'');this.validate();}}
  get disabled(){return bool(this,'disabled');}set disabled(v){this.toggleAttribute('disabled',!!v);}
  get minLength(){const raw=this.getAttribute('minlength'),value=Number(raw);return raw!==null&&raw!==''&&Number.isInteger(value)&&value>=0&&value<=128?value:3;}
  get maxLength(){const raw=this.getAttribute('maxlength'),value=Number(raw);return raw!==null&&raw!==''&&Number.isInteger(value)&&value>=0&&value<=128?Math.max(this.minLength,value):Math.max(24,this.minLength);}
  isValidUsername(value){return value.length>=this.minLength&&value.length<=this.maxLength&&/^[A-Za-z0-9_-]+$/.test(value);}
  syncRules(){if(!this.input)return;this.input.minLength=this.minLength;this.input.maxLength=this.maxLength;if(this.rules)this.rules.textContent=`${this.minLength}–${this.maxLength} characters · letters, numbers, underscores or hyphens`;}
  validate(){if(!this.input)return;this.controller?.abort();this.controller=null;const value=this.value;this.input.setCustomValidity('');if(!value){text(this.status,'');this.status.dataset.state='';return;}if(!this.isValidUsername(value)){const message=`Use ${this.minLength}–${this.maxLength} characters with letters, numbers, underscores or hyphens.`;this.input.setCustomValidity(message);text(this.status,message);this.status.dataset.state='error';return;}text(this.status,'Username format looks good.');this.status.dataset.state='success';clearTimeout(this.timer);if(this.hasAttribute('availability-url')&&!this.disabled){text(this.status,'Checking availability…');this.status.dataset.state='loading';this.timer=setTimeout(()=>this.checkAvailability(),350);}emit(this,'ui-input',{value});}
  async checkAvailability(){clearTimeout(this.timer);const endpoint=this.getAttribute('availability-url');if(this.disabled||!this.isConnected||!endpoint||!this.value||!this.isValidUsername(this.value))return;this.controller?.abort();const controller=new AbortController();this.controller=controller;const checked=this.value;text(this.status,'Checking availability…');this.status.dataset.state='loading';try{const response=await fetch(safeEndpoint(endpoint),{method:'POST',credentials:'same-origin',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({username:checked}),signal:controller.signal});const data=await response.json();if(controller.signal.aborted||this.controller!==controller||!this.isConnected||this.value!==checked)return;if(!response.ok)throw new Error(data?.message||'Availability check failed.');const available=data?.available===true;text(this.status,available?'Username is available.':data?.available===false?'That username is already taken.':'Availability could not be confirmed.');this.status.dataset.state=available?'success':data?.available===false?'error':'warning';emit(this,'ui-auth-availability',{username:checked,available:typeof data?.available==='boolean'?data.available:null});}catch(error){if(controller.signal.aborted||this.controller!==controller||!this.isConnected||error?.name==='AbortError')return;text(this.status,error.message||'Could not check availability.');this.status.dataset.state='warning';}finally{if(this.controller===controller)this.controller=null;}}
  syncDisabled(){if(this.input)this.input.disabled=bool(this,'disabled');}
  focus(options){this.input?.focus(options);}checkValidity(){return this.input?.checkValidity()??true;}reportValidity(){return this.input?.reportValidity()??true;}
}

export class UIAuthPasskey extends HTMLElement {
  static observedAttributes=['action','options-url','verify-url','label','disabled'];
  connectedCallback(){
    if(this.button){this.sync();return;}
    this.button=h('button',{type:'button',class:'ui-auth-passkey-button'},h('span',{class:'ui-auth-passkey-icon'},h('ui-icon',{name:'shield'})),h('span',{class:'ui-auth-passkey-copy'},h('strong',{text:this.getAttribute('label')||'Continue with a passkey'}),h('small',{text:'Use your device screen lock or security key'})),h('span',{class:'ui-auth-passkey-arrow',text:'↗'}));
    this.status=h('p',{class:'ui-auth-status','aria-live':'polite'});
    this.append(this.button,this.status);
    this.button.addEventListener('click',()=>this.run());
    this.sync();
  }
  disconnectedCallback(){
    this._runId=(this._runId||0)+1;
    this._runController?.abort();
    this._runController=null;
    this._running=false;
    if(this.button)delete this.button.dataset.loading;
  }
  attributeChangedCallback(name){
    if(!this.button)return;
    if(name==='label')this.button.querySelector('strong').textContent=this.getAttribute('label')||'Continue with a passkey';
    if(name==='disabled')this._runController?.abort();
    this.sync();
  }
  get disabled(){return bool(this,'disabled');}set disabled(v){this.toggleAttribute('disabled',!!v);}
  sync(){
    if(!this.button)return;
    const supported=passkey.supported();
    this.button.disabled=bool(this,'disabled')||!supported||!!this._running;
    if(!supported)text(this.status,'Passkeys are not supported in this browser.');
  }
  async run(){
    if(!this.button||this.button.disabled||this._running||!this.isConnected)return;
    const action=this.getAttribute('action')==='register'?'register':'authenticate';
    const optionsUrl=this.getAttribute('options-url'),verifyUrl=this.getAttribute('verify-url');
    if(!optionsUrl||!verifyUrl){
      text(this.status,'Configure options-url and verify-url to connect your authentication server.');
      this.status.dataset.state='warning';
      emit(this,'ui-auth-error',{code:'configuration_missing'});
      return;
    }
    const controller=new AbortController();
    const runId=(this._runId||0)+1;
    this._runId=runId;
    this._runController=controller;
    this._running=true;
    this.sync();
    this.button.dataset.loading='true';
    text(this.status,action==='register'?'Waiting for your device…':'Requesting passkey…');
    try{
      const result=await passkey[action]({optionsUrl,verifyUrl,signal:controller.signal});
      if(controller.signal.aborted||!this.isConnected||this._runId!==runId)return;
      text(this.status,action==='register'?'Passkey registered.':'Signed in with passkey.');
      this.status.dataset.state='success';
      emit(this,'ui-auth-success',{action,result});
    }catch(error){
      if(controller.signal.aborted||error?.name==='AbortError'||!this.isConnected||this._runId!==runId)return;
      text(this.status,error.message||'Passkey request failed.');
      this.status.dataset.state='error';
      emit(this,'ui-auth-error',{action,error});
    }finally{
      if(this._runController===controller){
        this._runController=null;
        this._running=false;
        if(this.button){
          delete this.button.dataset.loading;
          this.sync();
        }
      }
    }
  }
}

export class UIAuthVerification extends HTMLElement {
  static observedAttributes=['challenge-id','verify-url','resend-url','method','length','label','disabled'];
  connectedCallback(){
    if(this.code){this.sync();return;}
    this.heading=h('div',{class:'ui-auth-label',text:this.getAttribute('label')||'Verify it’s you'});
    this.description=h('p',{class:'ui-auth-hint',text:'Enter the one-time code from your authenticator or message.'});
    this.code=h('ui-otp-input',{length:this.getAttribute('length')||'6',label:'One-time verification code',autocomplete:'one-time-code'});
    this.verify=h('ui-button',{variant:'primary'},'Verify code');
    this.resend=h('button',{type:'button',class:'ui-auth-text-button'},'Resend code');
    this.status=h('p',{class:'ui-auth-status','aria-live':'polite'});
    this.append(this.heading,this.description,this.code,this.verify,this.resend,this.status);
    this.verify.addEventListener('click',()=>this.submit());
    this.resend.addEventListener('click',()=>this.sendAgain());
    this.code.addEventListener('ui-change',()=>{if(this.code.value.length===this.code.length)this.submit();});
    this.sync();
  }
  attributeChangedCallback(name){
    if(!this.code)return;
    if(name==='length')this.code.setAttribute('length',this.getAttribute('length')||'6');
    if(name==='label')this.heading.textContent=this.getAttribute('label')||'Verify it’s you';
    if(name==='disabled'){this._verifyController?.abort();this._resendController?.abort();}
    this.sync();
  }
  get disabled(){return bool(this,'disabled');}set disabled(v){this.toggleAttribute('disabled',!!v);}
  get value(){return this.code?.value||'';}set value(v){if(this.code)this.code.value=String(v??'');}
  disconnectedCallback(){
    this._verifyController?.abort();
    this._resendController?.abort();
    this._verifyController=null;
    this._resendController=null;
    this.busy=false;
    this.cooldownActive=false;
    clearInterval(this.cooldown);
    this.cooldown=null;
  }
  async submit(){
    const url=this.getAttribute('verify-url'),challengeId=this.getAttribute('challenge-id');
    if(this.disabled||this.busy||!this.isConnected)return;
    if(!url||!challengeId){text(this.status,'Configure challenge-id and verify-url first.');this.status.dataset.state='warning';return;}
    if(this.value.length!==this.code.length){text(this.status,'Enter the complete code.');this.status.dataset.state='error';return;}
    const controller=new AbortController();
    this._verifyController=controller;
    const code=this.value;
    this.busy=true;
    this.sync();
    text(this.status,'Verifying code…');
    try{
      const result=await verifySecondFactor({challengeId,code,method:this.getAttribute('method')||'totp'},{url,signal:controller.signal});
      if(controller.signal.aborted||!this.isConnected||this._verifyController!==controller)return;
      text(this.status,'Code verified.');
      this.status.dataset.state='success';
      emit(this,'ui-auth-success',{result,code});
    }catch(error){
      if(controller.signal.aborted||error?.name==='AbortError'||!this.isConnected||this._verifyController!==controller)return;
      text(this.status,error.message||'That code could not be verified.');
      this.status.dataset.state='error';
      emit(this,'ui-auth-error',{error});
    }finally{
      if(this._verifyController===controller){
        this._verifyController=null;
        this.busy=false;
        if(this.code)this.sync();
      }
    }
  }
  async sendAgain(){
    const url=this.getAttribute('resend-url'),challengeId=this.getAttribute('challenge-id');
    if(this.disabled||this._resendController||!this.isConnected)return;
    if(!url||!challengeId){text(this.status,'Configure challenge-id and resend-url first.');this.status.dataset.state='warning';return;}
    const controller=new AbortController();
    this._resendController=controller;
    this.sync();
    text(this.status,'Sending a new code…');
    try{
      await resendSecondFactor({challengeId,method:this.getAttribute('method')||'email'},{url,signal:controller.signal});
      if(controller.signal.aborted||!this.isConnected||this._resendController!==controller)return;
      text(this.status,'A new code has been sent.');
      this.status.dataset.state='success';
      emit(this,'ui-auth-resend',{challengeId});
      let remaining=30;
      this.cooldownActive=true;
      this.resend.textContent='Resend in '+remaining+'s';
      this.cooldown=setInterval(()=>{
        remaining-=1;
        if(remaining<=0){clearInterval(this.cooldown);this.cooldown=null;this.cooldownActive=false;this.resend.textContent='Resend code';this.sync();}
        else this.resend.textContent='Resend in '+remaining+'s';
      },1000);
    }catch(error){
      if(controller.signal.aborted||error?.name==='AbortError'||!this.isConnected||this._resendController!==controller)return;
      text(this.status,error.message||'Could not resend the code.');
      this.status.dataset.state='error';
    }finally{
      if(this._resendController===controller){this._resendController=null;this.sync();}
    }
  }
  sync(){if(!this.code)return;const disabled=bool(this,'disabled')||!!this.busy;this.code.disabled=disabled;this.verify.disabled=disabled;this.resend.disabled=disabled||!!this.cooldownActive||!!this._resendController;}
  focus(options){this.code?.focus(options);}
}

define('ui-auth-password',UIAuthPassword);
define('ui-auth-email',UIAuthEmail);
define('ui-auth-username',UIAuthUsername);
define('ui-auth-passkey',UIAuthPasskey);
define('ui-auth-verification',UIAuthVerification);
