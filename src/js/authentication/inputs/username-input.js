import {define,h,emit} from '../../core/dom.js';
export class UIAuthUsername extends HTMLElement{
 static get observedAttributes(){return ['name','label','placeholder','autocomplete','required','disabled','readonly','minlength','maxlength'];}
 connectedCallback(){if(this.field)return;this.field=h('ui-input',{type:'text',name:this.getAttribute('name')||'username',label:this.getAttribute('label')||'Username',placeholder:this.getAttribute('placeholder')||'Choose a username',autocomplete:this.getAttribute('autocomplete')||'username',maxlength:this.getAttribute('maxlength')||'32'});for(const a of ['required','disabled','readonly','minlength'])if(this.hasAttribute(a))this.field.setAttribute(a,this.getAttribute(a)||'');this.field.addEventListener('ui-input',e=>emit(this,'ui-input',{value:e.detail?.value??this.value}));this.field.addEventListener('ui-change',e=>emit(this,'ui-change',{value:e.detail?.value??this.value}));this.append(this.field);}
 attributeChangedCallback(name,oldValue,value){if(!this.field||oldValue===value)return;if(value==null)this.field.removeAttribute(name);else this.field.setAttribute(name,value);}
 get value(){return this.field?.value??'';}set value(v){if(this.field)this.field.value=String(v??'');}focus(o){this.field?.focus(o);}checkValidity(){return this.field?.checkValidity?.()??true;}reportValidity(){return this.field?.reportValidity?.()??true;}
}
define('ui-auth-username',UIAuthUsername);
