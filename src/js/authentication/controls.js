import { define, h, emit, bool, uid } from '../core/dom.js';
import { requireEndpoint } from './shared.js';
import { verifySecondFactor, resendSecondFactor } from './flows/two-factor.js';

const text = (node, value) => { if (node) node.textContent = value; };
const safeEndpoint = (value) => value ? requireEndpoint(value) : '';

export class UIAuthEmail extends HTMLElement {
  static observedAttributes=['label','placeholder','name','required','disabled'];
  connectedCallback(){if(this.input)return;this._inputId=uid('ui-auth-email');this.labelNode=h('label',{class:'ui-auth-label',for:this._inputId,text:this.getAttribute('label')||'Email address'});this.input=h('input',{id:this._inputId,class:'ui-auth-control',type:'email',name:this.getAttribute('name')||'email',placeholder:this.getAttribute('placeholder')||'you@example.com',autocomplete:'email',required:bool(this,'required'),disabled:bool(this,'disabled'),'aria-label':this.getAttribute('label')||'Email address'});this.status=h('div',{class:'ui-auth-status','aria-live':'polite'});this.suggestion=h('button',{type:'button',class:'ui-auth-suggestion',hidden:true});this.append(this.labelNode,this.input,this.status,this.suggestion);this.input.addEventListener('input',()=>this.validate());this.input.addEventListener('blur',()=>{this.input.value=this.value.trim();this.validate();emit(this,'ui-change',{value:this.value});});this.suggestion.addEventListener('click',()=>{this.input.value=this.suggestion.dataset.value||'';this.suggestion.hidden=true;this.validate();emit(this,'ui-change',{value:this.value});});this.validate();}
  get value(){return this.input?.value.trim()||'';}set value(v){if(this.input){this.input.value=String(v??'');this.validate();}}
  get disabled(){return bool(this,'disabled');}set disabled(v){this.toggleAttribute('disabled',!!v);}
  validate(){
    if(!this.input)return;
    const value=this.value;
    const valid=this.input.validity.valid;
    emit(this,'ui-input',{value,valid});
    this.suggestion.hidden=true;
    if(!value){text(this.status,'');this.status.dataset.state='';return;}
    if(!valid){text(this.status,'Enter a valid email address.');this.status.dataset.state='error';return;}
    const [local,domain]=value.split('@');
    const fixes={'gmial.com':'gmail.com','gmal.com':'gmail.com','gmai.com':'gmail.com','yaho.com':'yahoo.com','hotmal.com':'hotmail.com','outlok.com':'outlook.com'};
    if(fixes[domain?.toLowerCase()]){
      const corrected=local+'@'+fixes[domain.toLowerCase()];
      this.suggestion.dataset.value=corrected;
      this.suggestion.textContent='Did you mean '+corrected+'?';
      this.suggestion.hidden=false;
      text(this.status,'Check the email domain.');
      this.status.dataset.state='warning';
    }else{
      text(this.status,'Email format looks valid.');
      this.status.dataset.state='success';
    }
  }
  attributeChangedCallback(name,oldValue,value){if(!this.input||oldValue===value)return;if(name==='disabled'||name==='required')this.input[name]=this.hasAttribute(name);else if(name==='label'){this.labelNode.textContent=value||'Email address';this.input.setAttribute('aria-label',value||'Email address');}else if(name==='placeholder')this.input.placeholder=value||'';else if(name==='name')this.input.name=value||'email';}
  focus(options){this.input?.focus(options);}checkValidity(){return this.input?.checkValidity()??true;}reportValidity(){return this.input?.reportValidity()??true;}
}

export class UIAuthUsername extends HTMLElement {
  static observedAttributes=['label','placeholder','name','minlength','maxlength','availability-url','disabled'];
  connectedCallback(){if(this.input)return;this._inputId=uid('ui-auth-username');this.labelNode=h('label',{class:'ui-auth-label',for:this._inputId,text:this.getAttribute('label')||'Username'});this.input=h('input',{id:this._inputId,class:'ui-auth-control',type:'text',name:this.getAttribute('name')||'username',placeholder:this.getAttribute('placeholder')||'Choose a username',autocomplete:'username',minlength:this.getAttribute('minlength')||'3',maxlength:this.getAttribute('maxlength')||'24',pattern:'[A-Za-z0-9_\\-]+','aria-label':this.getAttribute('label')||'Username'});this.status=h('div',{class:'ui-auth-status','aria-live':'polite'});this.rules=h('div',{class:'ui-auth-hint',text:'3–24 characters · letters, numbers, underscores or hyphens'});this.append(this.labelNode,this.input,this.status,this.rules);this.syncRules();this.input.addEventListener('input',()=>this.validate());this.input.addEventListener('change',()=>emit(this,'ui-change',{value:this.value}));this.input.addEventListener('blur',()=>this.checkAvailability());this.syncDisabled();}
  disconnectedCallback(){clearTimeout(this.timer);this.controller?.abort();this.controller=null;}
  attributeChangedCallback(name,oldValue,value){if(!this.input||oldValue===value)return;if(name==='disabled'){if(this.disabled){clearTimeout(this.timer);this.controller?.abort();}this.syncDisabled();}else if(name==='availability-url'){clearTimeout(this.timer);this.controller?.abort();this.validate();}else if(name==='label'){this.labelNode.textContent=value||'Username';this.input.setAttribute('aria-label',value||'Username');}else if(name==='placeholder')this.input.placeholder=value||'';else if(name==='name')this.input.name=value||'username';else if(name==='minlength'||name==='maxlength'){this.syncRules();this.validate();}}
  get value(){return this.input?.value.trim()||'';}set value(v){if(this.input){this.input.value=String(v??'');this.validate();}}
  get disabled(){return bool(this,'disabled');}set disabled(v){this.toggleAttribute('disabled',!!v);}
  get minLength(){const raw=this.getAttribute('minlength'),value=Number(raw);return raw!==null&&raw!==''&&Number.isInteger(value)&&value>=0&&value<=128?value:3;}
  get maxLength(){const raw=this.getAttribute('maxlength'),value=Number(raw);return raw!==null&&raw!==''&&Number.isInteger(value)&&value>=0&&value<=128?Math.max(this.minLength,value):Math.max(24,this.minLength);}
  isValidUsername(value){return value.length>=this.minLength&&value.length<=this.maxLength&&/^[A-Za-z0-9_-]+$/.test(value);}
  syncRules(){if(!this.input)return;this.input.minLength=this.minLength;this.input.maxLength=this.maxLength;if(this.rules)this.rules.textContent=`${this.minLength}–${this.maxLength} characters · letters, numbers, underscores or hyphens`;}
  validate(){
    if(!this.input)return;
    this.controller?.abort();
    this.controller=null;
    const value=this.value;
    this.input.setCustomValidity('');
    const valid=!value||this.isValidUsername(value);
    emit(this,'ui-input',{value,valid});
    if(!value){text(this.status,'');this.status.dataset.state='';return;}
    if(!valid){
      const message=`Use ${this.minLength}–${this.maxLength} characters with letters, numbers, underscores or hyphens.`;
      this.input.setCustomValidity(message);
      text(this.status,message);
      this.status.dataset.state='error';
      return;
    }
    text(this.status,'Username format looks good.');
    this.status.dataset.state='success';
    clearTimeout(this.timer);
    if(this.hasAttribute('availability-url')&&!this.disabled){
      text(this.status,'Checking availability…');
      this.status.dataset.state='loading';
      this.timer=setTimeout(()=>this.checkAvailability(),350);
    }
  }
  async checkAvailability(){clearTimeout(this.timer);const endpoint=this.getAttribute('availability-url');if(this.disabled||!this.isConnected||!endpoint||!this.value||!this.isValidUsername(this.value))return;this.controller?.abort();const controller=new AbortController();this.controller=controller;const checked=this.value;text(this.status,'Checking availability…');this.status.dataset.state='loading';try{const response=await fetch(safeEndpoint(endpoint),{method:'POST',credentials:'same-origin',headers:{Accept:'application/json','Content-Type':'application/json'},body:JSON.stringify({username:checked}),signal:controller.signal});const data=await response.json();if(controller.signal.aborted||this.controller!==controller||!this.isConnected||this.value!==checked)return;if(!response.ok)throw new Error(data?.message||'Availability check failed.');const available=data?.available===true;text(this.status,available?'Username is available.':data?.available===false?'That username is already taken.':'Availability could not be confirmed.');this.status.dataset.state=available?'success':data?.available===false?'error':'warning';emit(this,'ui-auth-availability',{username:checked,available:typeof data?.available==='boolean'?data.available:null});}catch(error){if(controller.signal.aborted||this.controller!==controller||!this.isConnected||error?.name==='AbortError')return;text(this.status,error.message||'Could not check availability.');this.status.dataset.state='warning';}finally{if(this.controller===controller)this.controller=null;}}
  syncDisabled(){if(this.input)this.input.disabled=bool(this,'disabled');}
  focus(options){this.input?.focus(options);}checkValidity(){return this.input?.checkValidity()??true;}reportValidity(){return this.input?.reportValidity()??true;}
}

export class UIAuthVerification extends HTMLElement {
  static observedAttributes=['challenge-id','verify-url','resend-url','method','resend-method','length','label','disabled'];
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
      emit(this,'ui-auth-success',{challengeId},false,{bubbles:false,composed:false});
      return result;
    }catch(error){
      if(controller.signal.aborted||error?.name==='AbortError'||!this.isConnected||this._verifyController!==controller)return;
      text(this.status,error.message||'That code could not be verified.');
      this.status.dataset.state='error';
      emit(this,'ui-auth-error',{message:error?.message||'The verification request failed.',code:error?.code||'auth_error'});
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
      await resendSecondFactor({challengeId,method:this.getAttribute('resend-method')||'email'},{url,signal:controller.signal});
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

define('ui-auth-email',UIAuthEmail);
define('ui-auth-username',UIAuthUsername);
define('ui-auth-verification',UIAuthVerification);
