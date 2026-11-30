import {define,h,emit,bool} from '../../core/dom.js';
export class UIAuthPassword extends HTMLElement{
 static get observedAttributes(){return ['name','label','placeholder','autocomplete','required','disabled','readonly','minlength','maxlength'];}
 connectedCallback(){if(this.field)return;const attrs={type:'password',name:this.getAttribute('name')||'password',label:this.getAttribute('label')||'Password',placeholder:this.getAttribute('placeholder')||'Enter password',autocomplete:this.getAttribute('autocomplete')||'current-password'};for(const a of ['required','disabled','readonly','minlength','maxlength'])if(this.hasAttribute(a))attrs[a]=this.getAttribute(a)||'';this.field=h('ui-input',attrs);this.toggle=h('ui-button',{type:'button',variant:'subtle',size:'sm',icon:'eye',label:'Show password'});this.toggle.addEventListener('click',()=>this.setVisible(this.field.getAttribute('type')!=='text'));this.field.addEventListener('ui-input',e=>emit(this,'ui-input',{value:e.detail?.value??this.value,input:this}));this.field.addEventListener('ui-change',e=>emit(this,'ui-change',{value:e.detail?.value??this.value,input:this}));this.append(h('span',{class:'ui-auth-password-field'},this.field,this.toggle));}
 attributeChangedCallback(name,oldValue,value){if(!this.field||oldValue===value)return;if(value==null)this.field.removeAttribute(name);else this.field.setAttribute(name,value);}
 get value(){return this.field?.value??'';}set value(v){if(this.field)this.field.value=String(v??'');}
 get disabled(){return bool(this,'disabled');}set disabled(v){this.toggleAttribute('disabled',!!v);if(this.field)this.field.disabled=!!v;if(this.toggle)this.toggle.disabled=!!v;}
 setVisible(visible){if(!this.field)return;this.field.setAttribute('type',visible?'text':'password');this.toggle.setAttribute('icon',visible?'eye-off':'eye');this.toggle.setAttribute('label',visible?'Hide password':'Show password');this.toggle.setAttribute('aria-pressed',String(!!visible));}
 focus(options){this.field?.focus(options);}checkValidity(){return this.field?.checkValidity?.()??true;}reportValidity(){return this.field?.reportValidity?.()??true;}
}
define('ui-auth-password',UIAuthPassword);
