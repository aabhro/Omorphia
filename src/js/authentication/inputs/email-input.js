import {define,h,emit} from '../../core/dom.js';
export class UIAuthEmail extends HTMLElement{
 static get observedAttributes(){return ['name','label','placeholder','autocomplete','required','disabled','readonly'];}
 connectedCallback(){if(this.field)return;this.field=h('ui-input',{type:'email',name:this.getAttribute('name')||'email',label:this.getAttribute('label')||'Email address',placeholder:this.getAttribute('placeholder')||'you@example.com',autocomplete:this.getAttribute('autocomplete')||'email'});for(const a of ['required','disabled','readonly'])if(this.hasAttribute(a))this.field.setAttribute(a,'');this.field.addEventListener('ui-input',e=>emit(this,'ui-input',{value:e.detail?.value??this.value}));this.field.addEventListener('ui-change',e=>emit(this,'ui-change',{value:e.detail?.value??this.value}));this.append(this.field);}
 attributeChangedCallback(name,oldValue,value){if(!this.field||oldValue===value)return;if(value==null)this.field.removeAttribute(name);else this.field.setAttribute(name,value);}
 get value(){return this.field?.value??'';}set value(v){if(this.field)this.field.value=String(v??'');}focus(o){this.field?.focus(o);}checkValidity(){return this.field?.checkValidity?.()??true;}reportValidity(){return this.field?.reportValidity?.()??true;}
}
define('ui-auth-email',UIAuthEmail);
