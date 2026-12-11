import { JSDOM } from 'jsdom';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const dom = new JSDOM('<!doctype html><html data-ui-theme="dark"><body></body></html>', { runScripts:'outside-only', pretendToBeVisual:true, url:'http://localhost/' });
const w=dom.window,d=w.document; w.Element.prototype.scrollIntoView=()=>{}; const tick=(ms=0)=>new Promise((resolve)=>setTimeout(resolve,ms)); w.eval(readFileSync('dist/omorphia.min.js','utf8'));
const O=w.Omorphia,mount=(html)=>{const root=d.createElement('div');root.innerHTML=html;d.body.append(root);return root;};
let passed=0;const test=async(name,fn)=>{await fn();passed++;console.log('  ✓ '+name);};
await new Promise(r=>setTimeout(r,0));
await test('registers and exports all advanced elements',()=>{
 const names=['UIToolbar','UIContextMenu','UIMenubar','UINavigationMenu','UIShortcut','UICalendar','UIKanban','UIBreadcrumbs','UIProgressRing','UIStatCard','UICopyButton','UIColorPicker','UIFileUpload','UICombobox','UIMultiSelect','UINumberInput','UIOtpInput','UIRichTextEditor','UIDataTable','UITreeView','UISplitPanel','UIStepper','UIStep','UITimeline','UITimelineItem','UIRating','UISkeleton','UIEmptyState','UITour'];
 for(const name of names)assert.equal(typeof O[name],'function',name);
 assert.equal(w.customElements.get('ui-chart'), undefined, 'retired chart is not registered');
 assert.equal(w.customElements.get('ui-sparkline'), undefined, 'retired sparkline is not registered');
 assert.equal(O.UIChart, undefined, 'retired chart is not exported');
 assert.equal(O.UISparkline, undefined, 'retired sparkline is not exported');
 assert.equal(O.UIAuthPassword, undefined, 'retired password control is not exported');
 assert.equal(O.UIAuthPasskey, undefined, 'retired passkey control is not exported');
 for(const tag of ['ui-toolbar','ui-context-menu','ui-menubar','ui-navigation-menu','ui-shortcut','ui-calendar','ui-kanban','ui-breadcrumbs','ui-progress-ring','ui-stat-card','ui-copy-button','ui-color-picker','ui-file-upload','ui-combobox','ui-multi-select','ui-number-input','ui-otp-input','ui-rich-text-editor','ui-data-table','ui-tree-view','ui-split-panel','ui-stepper','ui-step','ui-timeline','ui-timeline-item','ui-rating','ui-skeleton','ui-empty-state','ui-tour'])assert.ok(w.customElements.get(tag),tag);
});
await test('command palette rejects unsafe navigation targets',()=>{
 const root=mount('<ui-command-palette></ui-command-palette>');
 const palette=root.querySelector('ui-command-palette');
 let selected=0;
 const before=w.location.href;
 palette.run({label:'Unsafe destination',href:'javascript:alert(1)',onSelect(){selected++;}});
 assert.equal(selected,1,'the selected command callback still runs');
 assert.equal(w.location.href,before,'unsafe href values do not navigate the page');
 root.remove();
});
await test('breadcrumbs render safe links and announce the current page',()=>{
 const crumbs=d.createElement('ui-breadcrumbs');crumbs.items=[{label:'Home',href:'/'},{label:'Projects',href:'/projects'},{label:'Current project',href:'javascript:alert(1)'}];d.body.append(crumbs);
 assert.equal(crumbs.querySelectorAll('a').length,2);assert.equal(crumbs.querySelector('[aria-current="page"]').textContent,'Current project');
 assert.equal(crumbs.querySelectorAll('.ui-breadcrumbs__separator').length,2);crumbs.items=[{label:'Home',href:'/'},{label:'Current',current:true},{label:'Later',href:'/later'}];assert.equal(crumbs.querySelectorAll('[aria-current="page"]').length,1);assert.equal(crumbs.querySelector('[aria-current="page"]').textContent,'Current');crumbs.items=[];assert.equal(crumbs.hidden,true);crumbs.remove();
});
await test('progress ring clamps values and exposes progress semantics',()=>{
 const ring=d.createElement('ui-progress-ring');ring.setAttribute('label','Upload');ring.setAttribute('show-value','');ring.value=120;ring.max=100;d.body.append(ring);
 assert.equal(ring.getAttribute('role'),'progressbar');assert.equal(ring.getAttribute('aria-valuenow'),'100');assert.equal(ring.valueNode.textContent,'100%');
 ring.value=-4;assert.equal(ring.getAttribute('aria-valuenow'),'0');
 ring.setAttribute('size','28');ring.setAttribute('thickness','30');
 assert.equal(ring.style.getPropertyValue('--ui-progress-size'),'48px','small rings retain enough inner diameter for their value');
 assert.equal(ring.style.getPropertyValue('--ui-progress-thickness'),'12px','ring thickness is capped at one quarter of its diameter');
 assert.equal(ring.valueNode.textContent,'0%');ring.remove();
});
await test('stat card reflects content and trend direction',()=>{
 const stat=d.createElement('ui-stat-card');stat.setAttribute('label','Revenue');stat.value='$12,400';stat.setAttribute('description','Compared with last month');stat.setAttribute('trend','up');stat.setAttribute('trend-label','+8%');d.body.append(stat);
 assert.equal(stat.valueNode.textContent,'$12,400');assert.equal(stat.trendNode.dataset.direction,'up');assert.equal(stat.trendNode.textContent,'+8% up');
 stat.setAttribute('trend','down');assert.equal(stat.trendNode.dataset.direction,'down');stat.remove();
});
await test('copy button copies values and target text with accessible feedback',async()=>{
 let copied='';
 Object.defineProperty(w.navigator,'clipboard',{configurable:true,value:{writeText:async(value)=>{copied=value;}}});
 const root=mount('<ui-copy-button value="install command" timeout="20"></ui-copy-button>');
 const el=root.querySelector('ui-copy-button');
 let eventValue='';
 let bubbledCopy=false;
 el.addEventListener('ui-copy',(event)=>{eventValue=event.detail.value ?? '';});
 d.addEventListener('ui-copy',()=>{bubbledCopy=true;},{once:true});
 assert.equal(await el.copy(),true);
 assert.equal(copied,'install command');
 assert.equal(eventValue,'','copy events no longer expose copied text');
 assert.equal(bubbledCopy,false,'copy events do not bubble to document listeners');
 assert.equal(el.button.textContent,'Copied');
 assert.equal(el.status.textContent,'Copied','copy completion is announced to assistive technology');
 assert.equal(el.status.getAttribute('aria-live'),'polite');
 await new Promise(resolve=>setTimeout(resolve,30));
 assert.equal(el.button.textContent,'Copy');
 const passwordComponentRoot=mount('<ui-input id="password-component-target" type="password" value="do-not-copy"></ui-input><ui-copy-button target="#password-component-target"></ui-copy-button>');
 const passwordComponentCopy=passwordComponentRoot.querySelector('ui-copy-button');
 assert.equal(await passwordComponentCopy.copy(),false,'custom input hosts backed by password controls are also rejected');
 passwordComponentRoot.remove();
 const passwordRoot=mount('<input id="secret-copy-target" type="password" value="do-not-copy"><ui-copy-button target="#secret-copy-target"></ui-copy-button>');
 const passwordCopy=passwordRoot.querySelector('ui-copy-button');
 let passwordCopyError='';
 passwordCopy.addEventListener('ui-copy-error',(event)=>{passwordCopyError=event.detail.message;});
 assert.equal(await passwordCopy.copy(),false,'password inputs are rejected as copy targets');
 assert.match(passwordCopyError,/password input values is not supported/i);
 passwordRoot.remove();
 const target=mount('<pre id="copy-source">target text</pre><ui-copy-button target="#copy-source"></ui-copy-button>').querySelector('ui-copy-button');
 assert.equal(await target.copy(),true);
 assert.equal(copied,'target text');
 target.disabled=true;
 assert.equal(await target.copy(),false,'disabled copy actions do nothing');
 target.remove();
 assert.equal(target._timer,null,'disconnecting clears the feedback timer');

 const missing=mount('<ui-copy-button></ui-copy-button>').querySelector('ui-copy-button');
 let missingMessage='';
 missing.addEventListener('ui-copy-error',(event)=>{missingMessage=event.detail.message;});
 assert.equal(await missing.copy(),false);
 assert.match(missingMessage,/Set a value or target/);

 Object.defineProperty(w.navigator,'clipboard',{configurable:true,value:{writeText:async()=>{throw new Error('Permission denied');}}});
 const denied=mount('<ui-copy-button value="private value"></ui-copy-button>').querySelector('ui-copy-button');
 let deniedMessage='';
 denied.addEventListener('ui-copy-error',(event)=>{deniedMessage=event.detail.message;});
 assert.equal(await denied.copy(),false);
 assert.equal(denied.status.textContent,'Copy failed');
 assert.match(deniedMessage,/Permission denied/);
 missing.remove();
 denied.remove();
 root.remove();
});
await test('time picker uses a draggable analog dial and keeps typed entry',()=>{
 const el=mount('<ui-time-picker name="alarm" value="14:30" format="12h" step="5"></ui-time-picker>').querySelector('ui-time-picker');
 assert.equal(el.value,'14:30');
 assert.ok(el.dial.classList.contains('ui-time-dial'));
 assert.equal(el.dial.getAttribute('role'),'slider');
 assert.equal(el.hourButton.textContent,'2');
 assert.equal(el.minuteButton.textContent,'30');
 assert.equal(el.period.textContent,'PM');
 assert.equal(el.panel.querySelector('.ui-time-title'),null,'the dial has no extra heading');
 assert.equal(el.display.querySelectorAll('button').length,3,'the compact readout still switches hour, minute and period');
 el.dial.getBoundingClientRect=()=>({left:0,top:0,width:232,height:232});
 let changes=0,inputs=0;
 el.addEventListener('ui-change',()=>changes++);
 el.addEventListener('ui-input',()=>inputs++);

 el.show();
 const originalTime=el.value;
 el.dial.dispatchEvent(new w.MouseEvent('pointerdown',{clientX:210,clientY:116,button:0,bubbles:true,cancelable:true}));
 d.dispatchEvent(new w.MouseEvent('pointermove',{clientX:22,clientY:116,bubbles:true,cancelable:true}));
 assert.notEqual(el.value,originalTime,'pointer movement previews the pending time');
 d.dispatchEvent(new w.MouseEvent('pointercancel',{clientX:22,clientY:116,bubbles:true,cancelable:true}));
 assert.equal(el.value,originalTime,'pointer cancellation restores the prior time');
 el.dial.dispatchEvent(new w.MouseEvent('pointerdown',{clientX:116,clientY:20,button:0,bubbles:true,cancelable:true}));
 d.dispatchEvent(new w.MouseEvent('pointerup',{clientX:116,clientY:20,button:0,bubbles:true,cancelable:true}));
 assert.equal(el._time.hour,12,'the top outer marker selects noon while preserving PM');
 assert.equal(el._dialPart,'minute','choosing an hour advances to the minute dial');
 assert.equal(el.value,'12:30');

 el.dial.dispatchEvent(new w.MouseEvent('pointerdown',{clientX:210,clientY:116,button:0,bubbles:true,cancelable:true}));
 d.dispatchEvent(new w.MouseEvent('pointermove',{clientX:22,clientY:116,button:0,bubbles:true,cancelable:true}));
 d.dispatchEvent(new w.MouseEvent('pointerup',{clientX:22,clientY:116,button:0,bubbles:true,cancelable:true}));
 assert.equal(el.value,'12:45','dragging around the minute dial updates the selected minute');
 assert.equal(el.getAttribute('value'),'12:45');
 assert.equal(el.hiddenValue.value,'12:45');
 assert.equal(changes,1);
 assert.equal(inputs,1);

 el.input.value='7:15 AM';
 el.input.dispatchEvent(new w.Event('input',{bubbles:true}));
 assert.equal(el.value,'07:15','typed AM/PM values remain accepted');
 assert.equal(el.hiddenValue.value,'07:15');
 el.input.dispatchEvent(new w.Event('change',{bubbles:true}));
 assert.equal(el.getAttribute('value'),'07:15');
 assert.equal(el.input.value,'7:15 AM');
 assert.equal(changes,2);
 assert.equal(inputs,3);

 let invalidDraft='';
 el.addEventListener('ui-invalid',(event)=>{invalidDraft=event.detail.value;});
 el.input.value='25:99';
 el.input.dispatchEvent(new w.Event('input',{bubbles:true}));
 el.input.dispatchEvent(new w.Event('change',{bubbles:true}));
 assert.equal(invalidDraft,'25:99','invalid typed values are reported without being silently replaced');
 assert.equal(el.input.value,'25:99','the invalid draft remains visible for correction');
 assert.equal(el.input.getAttribute('aria-invalid'),'true');
 assert.equal(el.value,'','invalid input never becomes the public value');
 assert.equal(el.hiddenValue.value,'','invalid input is excluded from form submission');
 assert.equal(el.hiddenValue.name,'','invalid input is not submitted under the configured field name');
 assert.equal(el.checkValidity(),false);
 assert.equal(el.reportValidity(),false);
 el.input.value='8:35';
 el.input.dispatchEvent(new w.Event('input',{bubbles:true}));
 assert.equal(el.value,'08:35','a valid correction restores the canonical value');
 assert.equal(el.checkValidity(),true);
 el.input.dispatchEvent(new w.Event('change',{bubbles:true}));
 assert.equal(el.getAttribute('value'),'08:35');
 el.value='07:15';

 el.dial.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true}));
 assert.equal(el.value,'07:20','keyboard arrows adjust the active minute by the configured step');
 el.dial.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
 assert.equal(el.getAttribute('value'),'07:20','Enter commits a keyboard-selected minute');
 el.disabled=true;
 assert.equal(el.pickDialAt(210,116,'minute'),false,'disabled time pickers ignore dial input');
 el.remove();
});
await test('time picker restores its committed value when disconnected during a dial drag',()=>{
 const el=mount('<ui-time-picker name="disconnect-time" value="09:20"></ui-time-picker>').querySelector('ui-time-picker');
 el.dial.getBoundingClientRect=()=>({left:0,top:0,width:232,height:232});
 el.setDialPart('minute');
 el.dial.dispatchEvent(new w.MouseEvent('pointerdown',{clientX:210,clientY:116,button:0,bubbles:true,cancelable:true}));
 d.dispatchEvent(new w.MouseEvent('pointermove',{clientX:22,clientY:116,bubbles:true,cancelable:true}));
 assert.notEqual(el.value,'09:20','drag movement previews a new minute');
 assert.equal(typeof el._dialDragCancel,'function');
 el.remove();
 assert.equal(el.value,'09:20','disconnect cancels the in-progress preview');
 assert.equal(el._dialDragCleanup,null,'disconnect removes document pointer listeners');
 assert.equal(el._dialDragCancel,null,'disconnect releases the cancellation callback');
 d.dispatchEvent(new w.MouseEvent('pointerup',{clientX:22,clientY:116,bubbles:true,cancelable:true}));
 assert.equal(el.value,'09:20','a late pointer release cannot commit a disconnected drag');
});
await test('24-hour time dial exposes inner midnight and evening hour rings',()=>{
 const el=mount('<ui-time-picker name="night" value="18:20" step="10"></ui-time-picker>').querySelector('ui-time-picker');
 assert.ok(el.dial.classList.contains('is-24-hour'));
 el.dial.getBoundingClientRect=()=>({left:0,top:0,width:232,height:232});
 assert.equal(el.pickDialAt(116,58,'hour'),true);
 assert.equal(el._time.hour,0,'the inner ring top marker selects midnight');
 assert.equal(el.hourButton.textContent,'00');
 el.finishDialSelection('hour');
 assert.equal(el._dialPart,'minute');
 el.pickDialAt(210,116,'minute');
 assert.equal(el._time.minute,20,'minute selection snaps to the configured ten-minute interval');
 el.finishDialSelection('minute');
 assert.equal(el.value,'00:20');
 assert.equal(el.hiddenValue.value,'00:20');
});
await test('color picker wheel selects hue, saturation, brightness, alpha and hex values',()=>{
 const el=mount('<ui-color-picker value="#b58bbf" alpha name="accent"></ui-color-picker>').querySelector('ui-color-picker');
 assert.equal(el.value,'#b58bbf');
  assert.equal(el.swatch.style.getPropertyValue('--ui-color-preview'),'#b58bbf','opaque preview uses the selected color directly');
 assert.ok(el.wheel.classList.contains('ui-color-wheel'));
 assert.equal(el.hueWheel.getAttribute('role'),'slider');
 assert.equal(el.saturation.getAttribute('role'),'slider');

 el.hueWheel.getBoundingClientRect=()=>({left:0,top:0,width:200,height:200});
 el.pickHue({clientX:100,clientY:0,preventDefault(){}});
 assert.equal(el.hueWheel.getAttribute('aria-valuenow'),'0','the top of the wheel selects red');
 assert.ok(el._dragCleanup,'pointer tracking is registered while dragging');
 d.dispatchEvent(new w.Event('pointerup'));
 assert.equal(el._dragCleanup,null,'pointer tracking is cleaned up on release');

 el.saturation.getBoundingClientRect=()=>({left:100,top:100,width:100,height:100});
 el.pickSaturation({clientX:200,clientY:100,preventDefault(){}});
 assert.equal(el.value,'#ff0000','the saturation field can select fully saturated, full-brightness red');
 el.hueWheel.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true}));
 assert.equal(el.hueWheel.getAttribute('aria-valuenow'),'1','the hue wheel supports keyboard adjustment');

 assert.equal(el.setColor('rgba(20,40,60,.5)'),true);
 assert.equal(el.value,'#14283c80');
  assert.ok(el.swatch.style.getPropertyValue('--ui-color-preview').startsWith('rgba('),'alpha preview exposes a translucent color layer');
 assert.equal(el.setColor('not-a-color'),false);
 assert.equal(el.querySelector('input[type=hidden]').value,'#14283c80');
 assert.ok(el.querySelectorAll('.ui-color-preset').length>=5);
 el.setColor('#f5f5f5');
  assert.equal(el.swatch.style.getPropertyValue('--ui-color-preview'),'#f5f5f5','opaque selections replace the alpha preview cleanly');
 assert.equal(el.querySelector('.ui-color-preset[data-color="#f5f5f5"]').getAttribute('aria-pressed'),'true');
 el.disabled=true;
 assert.equal(el.hueWheel.getAttribute('aria-disabled'),'true');
 el.remove();
 assert.equal(el._dragCleanup,null,'disconnect cleans up active pointer listeners');
});
await test('segmented OTP control keeps its own value cache and hidden form field',()=>{
 const el=mount('<ui-otp-input name="code" value="123456"></ui-otp-input>').querySelector('ui-otp-input');
 assert.equal(el.value,'123456');
 assert.equal(el.hiddenValue.value,'123456');
 assert.equal(el.hiddenValue.value.includes('<'),false,'OTP form data is plain text, not rich-text HTML');
 let lastInput=null, committedValue=null;
 el.addEventListener('ui-input',(event)=>{lastInput=event.detail.value;});
 el.addEventListener('ui-change',(event)=>{committedValue=event.detail.value;});
 el.setValue('654321',true);
 assert.equal(lastInput,'654321','OTP input events publish the OTP value on the originating component');
 assert.equal(el.hiddenValue.value,'654321');
 el.setValue('123456',true);
 assert.equal(lastInput,'123456');
 assert.equal(committedValue,'123456','a complete programmatic/pasted OTP value emits its commit event');
 assert.equal(el.hiddenValue.value,'123456');
 el.remove();
});
await test('composite controls serialize through native FormData and honor disabled fieldsets',()=>{
 const root=mount('<form><fieldset disabled><legend><ui-select name="legendChoice" value="yes"><ui-option value="yes">Yes</ui-option></ui-select></legend><ui-select name="blockedChoice" value="no"><ui-option value="no">No</ui-option></ui-select><ui-date-picker name="blockedDate" value="2026-12-01"></ui-date-picker><ui-date-range-picker name="blockedPeriod" start="2026-12-01" end="2026-12-02"></ui-date-range-picker><ui-combobox name="blockedCity" value="Dhaka"></ui-combobox><ui-color-picker name="blockedColor" value="#b58bbf"></ui-color-picker><ui-number-input name="blockedCount" value="3"></ui-number-input><ui-otp-input name="blockedCode" value="123456"></ui-otp-input><ui-rich-text-editor name="blockedContent" value="&lt;p&gt;Hello&lt;/p&gt;"></ui-rich-text-editor><ui-duration-input name="blockedDuration" value="90"></ui-duration-input></fieldset><ui-tag-input name="tags"></ui-tag-input></form>');
 const form=root.querySelector('form'),tags=root.querySelector('ui-tag-input');
 tags.value=['design','systems'];
 const fields=new w.FormData(form);
 assert.deepEqual(Array.from(fields.entries()),[
  ['legendChoice','yes'],
  ['tags','design'],
  ['tags','systems']
 ],'native FormData includes enabled first-legend controls and composite tag values, but excludes disabled fieldset descendants');
 root.remove();
});

await test('native form serialization covers the form-value inventory and fieldset rules', () => {
 const root=mount('<form><fieldset disabled><legend><ui-input name="legendText" value="allowed"></ui-input></legend><ui-input name="blockedText" value="blocked"></ui-input><ui-checkbox name="blockedCheck" value="yes" checked></ui-checkbox><ui-select name="blockedSelect" value="x"><ui-option value="x">X</ui-option></ui-select><ui-date-picker name="blockedDate" value="2026-12-01"></ui-date-picker><ui-tag-input name="blockedTags"></ui-tag-input></fieldset><ui-input name="text" value="hello"></ui-input><ui-textarea name="notes" value="body"></ui-textarea><ui-checkbox name="updates" value="yes" checked></ui-checkbox><ui-radio name="plan" value="team" checked></ui-radio><ui-switch name="enabled" value="yes" checked></ui-switch><ui-range name="volume" value="35"></ui-range><ui-select name="region" value="fra"><ui-option value="fra">Frankfurt</ui-option></ui-select><ui-date-picker name="release" value="2026-12-01"></ui-date-picker><ui-time-picker name="start" value="09:30"></ui-time-picker><ui-date-range-picker name="period" start="2026-12-01" end="2026-12-02"></ui-date-range-picker><ui-tag-input name="topics"></ui-tag-input><ui-combobox name="city" value="Dhaka"></ui-combobox><ui-number-input name="count" value="3"></ui-number-input><ui-otp-input name="code" value="123456"></ui-otp-input><ui-rich-text-editor name="content" value="&lt;p&gt;Hello&lt;/p&gt;"></ui-rich-text-editor><ui-duration-input name="duration" value="90"></ui-duration-input><ui-rating name="score" value="4"></ui-rating><ui-color-picker name="accent" value="#b58bbf"></ui-color-picker><ui-file-upload name="files"></ui-file-upload></form>');
 const form=root.querySelector('form');
 root.querySelector('ui-tag-input[name="topics"]').value=['design','systems'];
 const entries=Array.from(new w.FormData(form).entries()), values=(name)=>entries.filter(([key])=>key===name).map(([,value])=>value);
 assert.deepEqual(values('legendText'),['allowed'],'first legend remains enabled');
 for(const name of ['blockedText','blockedCheck','blockedSelect','blockedDate','blockedTags']) assert.deepEqual(values(name),[],name+' is excluded by disabled fieldset');
 for(const [name,expected] of [['text',['hello']],['notes',['body']],['updates',['yes']],['plan',['team']],['enabled',['yes']],['volume',['35']],['region',['fra']],['release',['2026-12-01']],['start',['09:30']],['period[start]',['2026-12-01']],['period[end]',['2026-12-02']],['topics',['design','systems']],['city',['Dhaka']],['count',['3']],['code',['123456']],['content',['<p>Hello</p>']],['duration',['90']],['score',['4']],['accent',['#b58bbf']]]) assert.deepEqual(values(name),expected,name+' serializes through native FormData');
 root.remove();
});

await test('required composite fields participate in native constraint validation', () => {
 const root=mount('<form><ui-checkbox name="consent" required></ui-checkbox><ui-select name="region" required></ui-select><ui-date-picker name="date" required></ui-date-picker><ui-date-range-picker name="period" required></ui-date-range-picker><ui-tag-input name="tags" required></ui-tag-input><ui-otp-input name="code" required></ui-otp-input><ui-rich-text-editor name="content" required></ui-rich-text-editor><ui-duration-input name="duration" required value="0"></ui-duration-input></form>');
 const form=root.querySelector('form');
 assert.equal(form.checkValidity(),false,'required empty composites block native submission');
 const checkbox=root.querySelector('ui-checkbox'), select=root.querySelector('ui-select'), date=root.querySelector('ui-date-picker'), range=root.querySelector('ui-date-range-picker'), tags=root.querySelector('ui-tag-input'), otp=root.querySelector('ui-otp-input'), editor=root.querySelector('ui-rich-text-editor'), duration=root.querySelector('ui-duration-input');
 for(const control of [checkbox,select,date,range,tags,otp,editor,duration]) assert.equal(control.checkValidity(),false,control.localName+' is invalid while required and empty');
 checkbox.checked=true; select.value='x'; date.value='2026-12-02'; range.value={start:'2026-12-02',end:'2026-12-03'}; tags.value=['systems']; otp.value='123456'; editor.value='<p>Ready</p>'; duration.value=90;
 assert.equal(form.checkValidity(),true,'valid composite values satisfy native validation proxies');
 root.remove();
});

await test('required radios share one native group validity proxy', () => {
 const root=mount('<form><ui-radio name="plan" value="starter" required></ui-radio><ui-radio name="plan" value="team" required></ui-radio><ui-radio name="plan" value="enterprise" required></ui-radio></form>');
 const form=root.querySelector('form'), radios=[...root.querySelectorAll('ui-radio')];
 assert.equal(radios.filter(r=>r.validityProxy.required).length,1,'a named radio group has one required proxy');
 assert.equal(form.checkValidity(),false,'a required radio group is invalid until one value is selected');
 radios[1].checked=true;
 assert.equal(form.checkValidity(),true,'selecting any enabled radio satisfies the group');
 radios[1].checked=false;
 assert.equal(form.checkValidity(),false,'unchecking every radio restores the required group constraint');
 root.remove();
});

await test('plain inputs, textarea, choices and range restore initial values on form reset', async () => {
 const root=mount('<form><ui-input name="title" value="Original"></ui-input><ui-textarea name="notes" value="First"></ui-textarea><ui-checkbox name="updates" checked></ui-checkbox><ui-radio name="plan" value="team" checked></ui-radio><ui-range name="volume" value="35"></ui-range></form>');
 const form=root.querySelector('form'), input=root.querySelector('ui-input'), textarea=root.querySelector('ui-textarea'), checkbox=root.querySelector('ui-checkbox'), radio=root.querySelector('ui-radio'), range=root.querySelector('ui-range');
 input.value='Changed'; textarea.value='Changed'; checkbox.checked=false; radio.checked=false; range.value=80;
 assert.equal(input._defaultValue,'Original','editing current input value does not replace its reset baseline');
 assert.equal(textarea._defaultValue,'First','editing current textarea value does not replace its reset baseline');
 form.reset(); await Promise.resolve();
 assert.equal(input.value,'Original'); assert.equal(textarea.value,'First'); assert.equal(checkbox.checked,true); assert.equal(radio.checked,true); assert.equal(range.value,35);
 root.remove();
});

await test('rating restores its initial value on form reset', async () => {
 const root=mount('<form><ui-rating name="score" value="3"></ui-rating></form>');
 const form=root.querySelector('form'), rating=root.querySelector('ui-rating');
 rating.value=5;
 assert.equal(rating.hiddenValue.value,'5');
 form.reset(); await Promise.resolve();
 assert.equal(rating.value,3);
 assert.equal(rating.hiddenValue.value,'3');
 root.remove();
});

await test('color picker emits live input and a committed change',()=>{
 const el=mount('<ui-color-picker value="#000000"></ui-color-picker>').querySelector('ui-color-picker');
 const events=[];
 el.addEventListener('ui-input',event=>events.push(['input',event.detail.value]));
 el.addEventListener('ui-change',event=>events.push(['change',event.detail.value]));
 el.setColor('#ff0000',true,false);
 assert.deepEqual(events.map(event=>event[0]),['input'],'live color updates do not announce a commit on every pointer move');
 el.setColor('#00ff00',true,true);
 assert.deepEqual(events.map(event=>event[0]),['input','input','change'],'a committed color edit follows its live input event');
 el.remove();
});
await test('file upload validates and preserves a valid file on invalid replacement',()=>{
 const el=mount('<ui-file-upload name="docs" accept=".pdf" multiple max-files="2" max-size="100"></ui-file-upload>').querySelector('ui-file-upload');
 assert.equal(el.addFiles([{name:'guide.pdf',type:'application/pdf',size:50},{name:'pic.png',type:'image/png',size:20},{name:'large.pdf',type:'application/pdf',size:200}]).length,1);
 assert.equal(el.files[0].name,'guide.pdf');assert.equal(el.error.hidden,false);assert.equal(el.removeFile(0),true);
 let pickerOpens=0;el.openPicker=()=>pickerOpens++;
 el.dropZone.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
 el.dropZone.dispatchEvent(new w.KeyboardEvent('keydown',{key:' ',bubbles:true,cancelable:true}));
 assert.equal(pickerOpens,2,'the drop surface opens the native picker from the keyboard');
 const drag=new w.Event('dragover',{bubbles:true,cancelable:true});
 el.dropZone.dispatchEvent(drag);
 assert.equal(drag.defaultPrevented,true);
 assert.equal(el.dropZone.classList.contains('is-dragging'),true);
 const drop=new w.Event('drop',{bubbles:true,cancelable:true});
 Object.defineProperty(drop,'dataTransfer',{value:{files:[{name:'dropped.pdf',type:'application/pdf',size:25}]}});
 el.dropZone.dispatchEvent(drop);
 assert.equal(drop.defaultPrevented,true);
 assert.equal(el.files[0].name,'dropped.pdf','dropped files pass through the same validation path');
 assert.equal(el.input.name,'docs','valid selected files remain native form fields');
 const one=mount('<ui-file-upload name="single" accept=".pdf"></ui-file-upload>').querySelector('ui-file-upload');
 one.addFiles([{name:'a.pdf',type:'',size:10}]);one.addFiles([{name:'bad.txt',type:'text/plain',size:10}]);
 assert.deepEqual(Array.from(one.files,f=>f.name),['a.pdf']);one.addFiles([{name:'b.pdf',type:'',size:10}]);assert.deepEqual(Array.from(one.files,f=>f.name),['b.pdf']);
 one.addFiles([{name:'first.pdf',type:'',size:10},{name:'second.pdf',type:'',size:10}]);
 assert.equal(one.files[0].name,'first.pdf','a single-file drop keeps the first accepted file');
 assert.match(one.error.textContent,/Only one file can be selected/,'extra dropped files are not silently discarded');
});
await test('multi-select restores its selected values on form reset',async()=>{
 const root=mount('<form><ui-multi-select name="topics" value="design,code"><ui-option value="design">Design</ui-option><ui-option value="code">Code</ui-option><ui-option value="ops">Operations</ui-option></ui-multi-select></form>');
 const form=root.querySelector('form'),select=root.querySelector('ui-multi-select');
 select.value=['ops'];
 assert.deepEqual(Array.from(select.value),['ops']);
 form.reset();
 await Promise.resolve();
 assert.deepEqual(Array.from(select.value),['design','code']);
 assert.deepEqual(Array.from(select.formFields.querySelectorAll('input'),input=>input.value),['design','code']);
 root.remove();
 d.body.append(root);
 select.value=['ops'];
 form.reset();
 await Promise.resolve();
 assert.deepEqual(Array.from(select.value),['design','code'],'reconnected multi-selects rebind form reset');
 root.remove();
});
await test('file upload clears native and component state on form reset',async()=>{
 const root=mount('<form><ui-file-upload name="attachments" accept=".pdf"></ui-file-upload></form>');
 const form=root.querySelector('form'),el=root.querySelector('ui-file-upload');
 el.addFiles([{name:'release.pdf',type:'application/pdf',size:42}]);
 assert.equal(el.files.length,1);
 assert.equal(el.input.name,'attachments');
 form.reset();
 await Promise.resolve();
 assert.equal(el.files.length,0);
 assert.equal(el.input.files.length,0);
 assert.equal(el.formValue.value,'');
 assert.equal(el.error.hidden,true);
 root.remove();
 d.body.append(root);
 el.addFiles([{name:'again.pdf',type:'application/pdf',size:24}]);
 form.reset();
 await Promise.resolve();
 assert.equal(el.files.length,0,'reconnected file upload controls rebind form reset');
 assert.equal(el.input.name,'attachments','file upload resynchronizes form name after reconnect');
 root.remove();
});
await test('time picker restores its initial value on form reset',async()=>{
 const root=mount('<form><ui-time-picker name="start" value="09:30"></ui-time-picker></form>');
 const form=root.querySelector('form'),picker=root.querySelector('ui-time-picker');
 picker.value='10:45';
 assert.equal(picker.hiddenValue.value,'10:45');
 form.reset();
 await Promise.resolve();
 assert.equal(picker.value,'09:30');
 assert.equal(picker.hiddenValue.value,'09:30');
 root.remove();
});
await test('color picker number input and OTP restore their initial values on form reset',async()=>{
 const root=mount('<form><ui-color-picker name="accent" value="#b58bbf"></ui-color-picker><ui-number-input name="count" value="5"></ui-number-input></form>');
 const form=root.querySelector('form'),color=root.querySelector('ui-color-picker'),number=root.querySelector('ui-number-input');
 const otp=new O.UIOtpInput();
 otp.setAttribute('name','code');
 otp.setAttribute('length','6');
 otp.value='123456';
 form.append(otp);
 color.value='#d4d4d4';number.value=8;otp.value='654321';
 assert.equal(color.formValue.value,'#d4d4d4');
 assert.equal(number.hiddenValue.value,'8');
 assert.equal(otp.hiddenValue.value,'654321');
 const cancelReset=(event)=>event.preventDefault();
 form.addEventListener('reset',cancelReset);
 form.reset();
 await Promise.resolve();
 assert.equal(color.value,'#d4d4d4','a prevented form reset does not restore component state');
 assert.equal(number.value,8);
 assert.equal(otp.value,'654321');
 form.removeEventListener('reset',cancelReset);
 form.reset();
 await Promise.resolve();
 assert.equal(color.value,'#b58bbf');
 assert.equal(color.formValue.value,'#b58bbf');
 assert.equal(number.value,5);
 assert.equal(number.hiddenValue.value,'5');
 assert.equal(otp.value,'123456');
 assert.equal(otp.hiddenValue.value,'123456');
 root.remove();
});
await test('combobox handles local and abortable async results and creation',async()=>{
 const el=mount('<ui-combobox allow-create min-chars="1"></ui-combobox>').querySelector('ui-combobox');
 el.data=[{value:'prod',label:'Production'},{value:'stage',label:'Staging'}];await el.search('prod');assert.equal(el._results[0].value,'prod');
 let firstSignal=null;el.source=async(q,signal)=>{
  if(q==='slow'){firstSignal=signal;await new Promise(resolve=>setTimeout(resolve,25));}
  return [{value:q,label:'Remote '+q}];
 };
 const pending=el.search('slow');await el.search('edge');await pending;
 assert.equal(el._results[0].value,'edge');assert.equal(firstSignal.aborted,true);
 let created='';el.addEventListener('ui-create',e=>created=e.detail.value);el.create('custom');assert.equal(created,'custom');assert.equal(el.hiddenValue.value,'custom');
});
await test('combobox restores its initial value on form reset and reconnect',async()=>{
 const root=mount('<form><ui-combobox name="city" value="Paris" min-chars="1"></ui-combobox></form>');
 const form=root.querySelector('form'),combo=root.querySelector('ui-combobox');
 combo.value='Tokyo';
 assert.equal(combo.formValue.value,'Tokyo');
 form.reset();
 await Promise.resolve();
 assert.equal(combo.value,'Paris');
 assert.equal(combo.formValue.value,'Paris');
 root.remove();
 d.body.append(root);
 combo.value='Oslo';
 form.reset();
 await Promise.resolve();
 assert.equal(combo.value,'Paris');
 root.remove();
});
await test('rich text editor restores its sanitized initial value on form reset',async()=>{
 const root=mount('<form><ui-rich-text-editor name="content" value="&lt;p&gt;Original&lt;/p&gt;"></ui-rich-text-editor></form>');
 const form=root.querySelector('form'),editor=root.querySelector('ui-rich-text-editor');
 editor.value='<p>Changed</p>';
 assert.equal(editor.hiddenValue.value,'<p>Changed</p>');
 form.reset();
 await Promise.resolve();
 assert.equal(editor.value,'<p>Original</p>');
 assert.equal(editor.hiddenValue.value,'<p>Original</p>');
 root.remove();
});
await test('multi-select groups options and removes external chips',()=>{
 const el=mount('<ui-multi-select name="topics"><ui-option value="design" group="Work">Design</ui-option><ui-option value="code" group="Work">Code</ui-option></ui-multi-select>').querySelector('ui-multi-select');
 el.choose(el.options[0]);el.choose(el.options[1]);assert.deepEqual(Array.from(el.value),['design','code']);assert.equal(el.chipBar.querySelectorAll('.ui-multi-chip').length,2);
 assert.equal(el.chipBar.closest('button'),null);assert.ok(el.list.querySelector('.ui-select-group'));el.chipBar.querySelector('button').click();assert.deepEqual(Array.from(el.value),['code']);
 el.disabled=true;
 assert.equal(el.chipBar.querySelector('button').disabled,true,'selected chip controls follow the parent disabled state');
 assert.equal(el.removeValue('code'),false,'disabled multi-selects reject chip removal');
 assert.deepEqual(Array.from(el.value),['code']);
 el.disabled=false;
 assert.equal(el.removeValue('code'),true,'enabled multi-selects expose a successful removal result');
 assert.deepEqual(Array.from(el.value),[]);
});
await test('number input clamps limits and precision',()=>{
 const el=mount('<ui-number-input value="1.5" min="0" max="2" step="0.25" precision="2"></ui-number-input>').querySelector('ui-number-input');
 el.stepBy(1);assert.equal(el.value,1.75);el.value=8;assert.equal(el.value,2);assert.equal(el.increment.disabled,true);el.value=-2;assert.equal(el.value,0);assert.equal(el.hiddenValue.value,'0');
});
await test('OTP input combines segmented values and disabled state',()=>{
 const el=mount('<ui-otp-input length="6" name="code"></ui-otp-input>').querySelector('ui-otp-input');el.setValue('123456');
 assert.equal(el.value,'123456');assert.equal(el.inputs.length,6);assert.equal(el.hiddenValue.value,'123456');el.setAttribute('mask','');el.sync();assert.equal(el.inputs[0].value,'1');
 el.disabled=true;assert.ok(el.inputs.every(i=>i.disabled));el.disabled=false;assert.ok(el.inputs.every(i=>!i.disabled));
});
await test('rich text editor sanitizes markup and shares a document selection listener',()=>{
 const originalAdd=d.addEventListener;
 const originalRemove=d.removeEventListener;
 let selectionAdds=0, selectionRemoves=0;
 d.addEventListener=function(type,...args){if(type==='selectionchange')selectionAdds++;return originalAdd.call(this,type,...args);};
 d.removeEventListener=function(type,...args){if(type==='selectionchange')selectionRemoves++;return originalRemove.call(this,type,...args);};
 try {
  const root=mount('<ui-rich-text-editor name="body"></ui-rich-text-editor><ui-rich-text-editor name="secondary"></ui-rich-text-editor>');
  const [el,second]=root.querySelectorAll('ui-rich-text-editor');
  el.value='<p>Hello <strong>world</strong><script>alert(1)</script><svg><style>body{display:none}</style><script>alert(2)</script></svg><math><mi>x</mi></math><a href="javascript:alert(1)" onclick="alert(2)">link</a></p>';
  assert.ok(el.value.includes('<strong>world</strong>'));
  assert.doesNotMatch(el.value,/script|javascript:|onclick/i);
  assert.doesNotMatch(el.value,/<svg|<math|<style/i,'foreign SVG and MathML subtrees are removed, not unwrapped');
  assert.equal(el.setLink('javascript:alert(1)'),false);
  el.openLinkEditor();
  assert.equal(el.linkEditor.isConnected,true,'the inline link editor is mounted inside the rich-text control');
  assert.equal(el.linkInput.isConnected,true,'the URL input is attached before receiving focus');
  assert.equal(d.activeElement,el.linkInput,'opening the link editor moves focus to its URL input');
  el.linkCancel.click();
  assert.equal(el.linkEditor.hidden,true,'cancel dismisses the inline link editor');
  const range=d.createRange();range.selectNodeContents(el.editor);range.collapse(false);
  const selection=d.getSelection();selection.removeAllRanges();selection.addRange(range);
  const paste=new w.Event('paste',{bubbles:true,cancelable:true});
  Object.defineProperty(paste,'clipboardData',{value:{getData(type){return type==='text/html'?'<p onclick="run()">Safe<img src=x onerror="run()"><a href="javascript:run()">link</a><script>run()</script><svg><foreignObject><p>foreign</p></foreignObject></svg><math><mi>unsafe</mi></math></p>':'Plain safe text';}}});
  el.onPaste(paste);
  assert.equal(paste.defaultPrevented,true);
  assert.doesNotMatch(el.value,/onclick|onerror|javascript:|<script|<img/i,'pasted markup is sanitized before insertion');
  assert.doesNotMatch(el.value,/<svg|<math|foreignObject/i,'pasted foreign-namespace content is removed');
  assert.ok(el.value.includes('Safe') && el.value.includes('link'));
  assert.equal(el.hiddenValue.value,el.value);
  el.setAttribute('readonly','');
  assert.equal(el.editor.getAttribute('aria-readonly'),'true');
  assert.equal(el.editor.getAttribute('aria-disabled'),'false');
  el.setAttribute('disabled','');
  assert.equal(el.editor.getAttribute('aria-disabled'),'true');
  assert.equal(selectionAdds,1,'multiple rich-text editors share one document listener');
  el.remove();
  assert.equal(selectionRemoves,0,'the shared listener remains while another editor is connected');
  second.remove();
  assert.equal(selectionRemoves,1,'disconnecting the last editor releases the shared listener');
  root.append(el);
  assert.equal(selectionAdds,2,'reconnection installs one new shared listener');
  el.remove();
 } finally {
  d.addEventListener=originalAdd;
  d.removeEventListener=originalRemove;
 }
});
await test('data table filters, sorts, paginates, hides columns and selects rows',()=>{
 const el=mount('<ui-data-table page-size="2" selectable sortable filterable></ui-data-table>').querySelector('ui-data-table');
 el.columns=[{key:'name',label:'Name'},{key:'rank',label:'Rank'}];el.data=[{name:'Beta',rank:2},{name:'Alpha',rank:1},{name:'Gamma',rank:3}];
 el.setFilter('alpha');assert.equal(el.filteredRows.length,1);el.setFilter('');el._sort={key:'rank',direction:'asc'};el.render();assert.equal(el.filteredRows[0].row.name,'Alpha');
 const rankToggle=Array.from(el.columnOptions.querySelectorAll('ui-checkbox')).find(item=>item.getAttribute('label')==='Rank');
 assert.ok(rankToggle,'column visibility uses the custom checkbox');rankToggle.control.click();
 assert.equal(el._visible.has('rank'),false);assert.equal(el.table.querySelectorAll('thead th[aria-sort]').length,1);
 assert.equal(el.setColumnVisible('name',false),false,'the final visible column cannot be hidden');
 assert.equal(el._visible.has('name'),true,'the table retains one visible data column');
 el.go(2);assert.equal(el.page,2);
 const rowToggle=el.table.querySelector('tbody ui-checkbox');assert.ok(rowToggle,'row selection uses the custom checkbox');rowToggle.control.click();
 assert.equal(el.selectedRows.length,1);assert.equal(el.querySelectorAll('input[type=checkbox]').length,0);
});
await test('data table sorts custom values safely and keeps stable ties and nulls last',()=>{
 const el=mount('<ui-data-table sortable></ui-data-table>').querySelector('ui-data-table');
 el.columns=[{key:'label',label:'Label',sortValue:(row)=>row.sort}];
 el.data=[{id:1,label:'Ten',sort:'item 10'},{id:2,label:'Two A',sort:'item 2'},{id:3,label:'Two B',sort:'item 2'},{id:4,label:'Missing',sort:null}];
 el._sort={key:'label',direction:'asc'};el.render();
 assert.deepEqual(el.filteredRows.map(({row})=>row.id),[2,3,1,4]);
 el._sort={key:'label',direction:'desc'};el.render();
 assert.deepEqual(el.filteredRows.map(({row})=>row.id),[1,2,3,4]);
 el.remove();
});
await test('data table clamps page sizes and clears stale sorting when columns change',()=>{
 const el=mount('<ui-data-table page-size="0"></ui-data-table>').querySelector('ui-data-table');
 assert.equal(el.pageSize,1,'zero is clamped to one rather than falling back to the default');
 el.setAttribute('page-size','9000');assert.equal(el.pageSize,500,'rendered pages remain bounded');
 el.columns=[{key:'first'},{key:'second'}];el._sort={key:'removed',direction:'asc'};
 el.columns=[{key:'first'}];assert.equal(el._sort,null,'sorting resets when its column disappears');
 assert.equal(el.setColumnVisible('first',false),false,'the only column remains visible');
 el.remove();
});
await test('data table preserves selected rows by stable row key across data updates',()=>{
 const el=mount('<ui-data-table row-key="id" selectable page-size="5"></ui-data-table>').querySelector('ui-data-table');
 el.columns=[{key:'name',label:'Name'}];el.data=[{id:'a',name:'Alpha'},{id:'b',name:'Beta'}];
 el.table.querySelector('tbody ui-checkbox').control.click();
 assert.equal(el.selectedRows[0].id,'a');
 el.data=[{id:'b',name:'Beta updated'},{id:'a',name:'Alpha updated'}];
 assert.equal(el.selectedRows.length,1);assert.equal(el.selectedRows[0].name,'Alpha updated');
 assert.equal(el.table.querySelectorAll('tbody ui-checkbox')[1].checked,true);
 el.data=[{id:'b',name:'Beta only'}];assert.equal(el.selectedRows.length,0);
});
await test('tree view expands, selects, and prevents invalid reparenting',()=>{
 const el=mount('<ui-tree-view selectable multiple drag-drop></ui-tree-view>').querySelector('ui-tree-view');
 el.data=[{id:'root',label:'Root',children:[{id:'child',label:'Child'},{id:'target',label:'Target',children:[]}]}];el.expanded=['root'];
 assert.deepEqual(Array.from(el.visibleNodes(),({node})=>node.id),['root','child','target']);el.select('child');assert.deepEqual(Array.from(el.value),['child']);
 assert.equal(el.move('child','target'),true);assert.equal(el.find('child').parent.id,'target');assert.equal(el.move('target','child'),false);
 assert.ok(el.expanded.includes('target'));el.toggle('target');assert.ok(!el.expanded.includes('target'));
});
await test('tree view exposes multiselect semantics and follows the tree keyboard model',()=>{
 const el=mount('<ui-tree-view selectable multiple></ui-tree-view>').querySelector('ui-tree-view');
 el.data=[{id:'root',label:'Root',children:[{id:'one',label:'One'},{id:'two',label:'Two'}]}];
 assert.equal(el.root.getAttribute('aria-multiselectable'),'true');
 assert.equal(el.root.querySelectorAll('[tabindex="0"]').length,1,'the tree keeps one roving tab stop');
 assert.ok(Array.from(el.root.querySelectorAll('.ui-tree-row button')).every((button)=>button.tabIndex===-1),'nested tree buttons do not add tab stops');
 const press=(id,key)=>{
  const row=[...el.root.querySelectorAll('[data-node-id]')].find((item)=>item.dataset.nodeId===id);
  row.dispatchEvent(new w.KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}));
 };
 press('root','ArrowRight');
 assert.ok(el.expanded.includes('root'));
 assert.equal(d.activeElement.dataset.nodeId,'root','opening a closed node keeps focus on its parent');
 press('root','ArrowRight');
 assert.equal(d.activeElement.dataset.nodeId,'one','a second Right Arrow moves into the first child');
 press('one','ArrowDown');
 assert.equal(d.activeElement.dataset.nodeId,'two');
 press('two','Home');
 assert.equal(d.activeElement.dataset.nodeId,'root');
 press('root','ArrowLeft');
 assert.ok(!el.expanded.includes('root'));
 assert.equal(d.activeElement.dataset.nodeId,'root','collapsing keeps focus on the parent');
 press('root','Enter');
 let activated=null;
 el.addEventListener('ui-activate',(event)=>{activated=event.detail.id;},{once:true});
 press('root','Enter');
 assert.equal(activated,'root');
 el.value=['two'];
 el.focus();
 assert.equal(d.activeElement.dataset.nodeId,'two','focusing a multiselect tree enters at its first selected node');
 el.remove();
});
await test('tree view normalizes null rows, IDs, and labels',()=>{
 const el=mount('<ui-tree-view selectable></ui-tree-view>').querySelector('ui-tree-view');
 el.data=[null,{id:null,label:null,name:'Workspace',children:[null,{id:'null',label:'null',title:'notes.md'},{id:'empty'}]}];
 el.expanded=['tree-root-2'];
 assert.deepEqual(Array.from(el.visibleNodes(),({node})=>node.id),['tree-root-2','tree-root-2-2','empty']);
 assert.deepEqual(Array.from(el.visibleNodes(),({node})=>node.label),['Workspace','notes.md','empty']);
 assert.doesNotMatch(el.root.textContent, /\b(?:null|undefined)\b/i);
 assert.equal(el.find('tree-root-2-2').node.label,'notes.md');
 el.data=[{id:'counted',label:'Files',count:3},{id:'no-count',label:'Empty'}];
 assert.equal(el.root.querySelector('.ui-tree-count')?.textContent,'3','real count values still render');
 assert.doesNotMatch(el.root.textContent, /\b(?:null|undefined)\b/i);
 el.data=[
  {id:'duplicate',label:'First',children:[{id:'duplicate',label:'Nested'}]},
  {id:'duplicate',label:'Second'}
 ];
 el.expanded=['duplicate'];
 const ids=el.visibleNodes().map(({node})=>node.id);
 assert.equal(new Set(ids).size,3,'duplicate external IDs are normalized to stable unique keys');
 el.data=[
  {id:'locked-source',label:'Locked source',disabled:true},
  {id:'locked-target',label:'Locked target',disabled:true,children:[]},
  {id:'available',label:'Available',children:[]}
 ];
 assert.equal(el.move('locked-source','available'),false,'disabled source nodes cannot be moved');
 assert.equal(el.move('available','locked-target'),false,'nodes cannot be dropped onto disabled targets');
});
await test('large trees retain source data while bounding visible DOM nodes',()=>{
 const el=mount('<ui-tree-view max-visible-nodes="80"></ui-tree-view>').querySelector('ui-tree-view');
 el.data=Array.from({length:50000},(_,index)=>({id:'node-'+index,label:'Node '+index}));
 assert.equal(el.data.length,50000,'the normalized source data is retained');
 assert.equal(el.visibleNodes().length,80,'visible traversal obeys the configured budget');
 assert.equal(el.root.querySelectorAll('[data-node-id]').length,80,'rendered tree rows obey the same budget');
 assert.ok(el.root.textContent.includes('Visible item limit reached'));
 assert.equal(el.find('node-49999').node.label,'Node 49999','items beyond the current visible window remain addressable');
 const cyclic={id:'cycle',label:'Cycle'};cyclic.children=[cyclic];el.data=[cyclic];el.expanded=['cycle'];
 assert.deepEqual(Array.from(el.visibleNodes(),({node})=>node.id),['cycle'],'cyclic source data is safely truncated');
 el.remove();
});
await test('split panel supports bounded pointer and keyboard sizing with persistence',()=>{
 const el=mount('<ui-split-panel direction="horizontal" sizes="40,60" storage-key="test-panel"><div slot="start">Left</div><div slot="end">Right</div></ui-split-panel>').querySelector('ui-split-panel');
 assert.equal(el.ratio,40);el.ratio=65;assert.equal(el.start.style.flexBasis,'65%');el.persist();assert.equal(w.localStorage.getItem('omorphia:split:test-panel'),'65');
 el.separator.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true,cancelable:true}));assert.equal(el.ratio,63);
 el.getBoundingClientRect=()=>({left:0,top:0,width:100,height:100});
 const pointer=(type,id,x,y)=>{const event=new w.Event(type,{bubbles:true,cancelable:true});Object.defineProperties(event,{pointerId:{value:id},clientX:{value:x},clientY:{value:y}});return event;};
 w.localStorage.removeItem('omorphia:split:test-panel');
 let changes=0;el.addEventListener('ui-change',()=>changes++);
 el.startResize({button:0,pointerId:7,clientX:60,clientY:0,preventDefault(){}});
 d.dispatchEvent(pointer('pointermove',8,90,0));
 assert.equal(el.ratio,60,'pointer events from another pointer are ignored');
 d.dispatchEvent(pointer('pointermove',7,75,0));
 assert.equal(el.ratio,75);
 d.dispatchEvent(pointer('pointercancel',7,75,0));
 assert.equal(el.ratio,63,'cancelling a resize restores the original ratio');
 assert.equal(w.localStorage.getItem('omorphia:split:test-panel'),null,'cancelled changes are not persisted');
 assert.equal(changes,0,'cancelled changes do not emit a committed change');
 el.startResize({button:0,pointerId:9,clientX:70,clientY:0,preventDefault(){}});
 d.dispatchEvent(pointer('pointerup',9,72,0));
 assert.equal(el.ratio,72);
 assert.equal(w.localStorage.getItem('omorphia:split:test-panel'),'72');
 assert.equal(changes,1);
 el.startResize({button:0,pointerId:10,clientX:80,clientY:0,preventDefault(){}});
 el.remove();
 assert.equal(el._resizeCleanup,null,'disconnecting during a drag releases document listeners');
 assert.equal(el.ratio,72,'disconnecting during a drag restores the last committed size');
 assert.equal(changes,1);
});
await test('split panel collapses vertically at a narrow container width',()=>{
 const el=mount('<ui-split-panel collapse-at="600"><div slot="start">Navigation</div><div slot="end">Content</div></ui-split-panel>').querySelector('ui-split-panel');
 assert.equal(el.dataset.direction,'horizontal');
 el._updateCollapsedLayout(true);
 assert.equal(el.dataset.direction,'vertical');
 assert.equal(el.hasAttribute('data-collapsed'),true);
 assert.equal(el.style.flexDirection,'column');
 assert.equal(el.separator.getAttribute('aria-orientation'),'horizontal');
 const before=el.ratio;
 const down=new w.KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true,cancelable:true});
 el.separator.dispatchEvent(down);
 assert.equal(el.ratio,before+2,'vertical collapse uses vertical resize keys');
 const left=new w.KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true,cancelable:true});
 el.separator.dispatchEvent(left);
 assert.equal(left.defaultPrevented,false,'horizontal resize keys are ignored while stacked');
 el._updateCollapsedLayout(false);
 assert.equal(el.dataset.direction,'horizontal');
 assert.equal(el.hasAttribute('data-collapsed'),false);
 el.getBoundingClientRect=()=>({width:800,height:100,left:0,top:0});
 el.remove();
 el.connectedCallback();
 assert.equal(el.separator.getAttribute('aria-orientation'),'vertical','reconnection restores the configured direction');
 el.remove();
});
await test('stepper validates and moves between stages',()=>{
 const el=mount('<ui-stepper linear><ui-step label="First" value="first"><ui-input name="title" value="Atlas"></ui-input></ui-step><ui-step label="Second" value="second">Review</ui-step></ui-stepper>').querySelector('ui-stepper');
 assert.equal(el.index,0);assert.equal(el.nextStep(),true);assert.equal(el.index,1);assert.equal(el.nextStep(),true);assert.equal(el.previous(),true);assert.equal(el.index,0);
});
await test('timeline exposes event items, time labels and status',()=>{
 const root=mount('<ui-timeline><ui-timeline-item title="Created" time="09:00" status="complete">Started</ui-timeline-item><ui-timeline-item title="Running" time="09:30" status="current">Building</ui-timeline-item></ui-timeline>');
 const items=root.querySelectorAll('ui-timeline-item');assert.equal(items.length,2);assert.equal(items[0].dataset.status,'complete');assert.equal(items[1].querySelector('time').textContent,'09:30');assert.equal(root.querySelector('ui-timeline').getAttribute('role'),'list');
});
await test('rating supports half steps and max changes',()=>{
 const el=mount('<ui-rating value="2.5" allow-half show-value name="score"></ui-rating>').querySelector('ui-rating');
 assert.equal(el.value,2.5);assert.equal(el.numeric.textContent,'2.5 / 5');el.setValue(4.5);assert.equal(el.hiddenValue.value,'4.5');el.setAttribute('max','3');assert.equal(el.value,3);
});
await test('skeleton and empty state render accessible content',()=>{
 const root=mount('<ui-skeleton variant="text" lines="3" label="Loading projects"></ui-skeleton><ui-empty-state title="Nothing here" description="Create your first project."><ui-button>Create</ui-button></ui-empty-state>');
 const skeleton=root.querySelector('ui-skeleton');assert.equal(skeleton.querySelectorAll('.ui-skeleton-shape').length,3);assert.equal(skeleton.getAttribute('aria-label'),'Loading projects');
 const empty=root.querySelector('ui-empty-state');assert.equal(empty.querySelector('.ui-empty-title').textContent,'Nothing here');assert.equal(empty.querySelector('.ui-empty-actions ui-button').textContent,'Create');assert.equal(empty.children.length,4);
});
await test('tour portals its spotlight to the viewport and restores target state',()=>{
 const root=mount('<div id="tour-target">Target</div><ui-tour></ui-tour>');
 root.style.position='relative';root.style.contain='layout style';
 const target=root.querySelector('#tour-target'),el=root.querySelector('ui-tour');
 let scrollOptions=null;
 target.getBoundingClientRect=()=>({left:120,top:100,right:220,bottom:150,width:100,height:50});
 target.scrollIntoView=(options)=>{scrollOptions=options;};
 el.steps=[{selector:'#tour-target',title:'First',description:'First step'},{selector:'#tour-target',title:'Second'}];
 assert.equal(el.start(),true);
 assert.equal(el.target.id,'tour-target');
 assert.ok(el.target.classList.contains('ui-tour-target'));
 el.positionPanel();
 assert.equal(el.layer.parentElement,d.body,'the overlay escapes layout-contained demo wrappers');
 assert.equal(el.panel.parentElement,el.layer,'the tooltip shares the viewport overlay layer');
 assert.equal(el.scrimParts.length,4,'four scrim panels leave a real target cutout');
 assert.equal(el.scrimParts[0].style.height,'92px','the spotlight cutout tracks the target rectangle');
 assert.equal(scrollOptions?.behavior,'smooth');
 assert.equal(scrollOptions?.block,'center');
 assert.equal(scrollOptions?.inline,'nearest');
 assert.equal(target.style.position,'','the tour does not alter target positioning');
 assert.equal(target.style.zIndex,'','the tour does not alter target stacking');
 assert.equal(target.getAttribute('aria-describedby'),el.descriptionNode.id);
 assert.equal(el.start(),true,'starting an active tour restarts it cleanly');
 d.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true}));
 assert.equal(el.open,true,'one arrow key does not advance multiple times after a restart');
 assert.equal(el.counter.textContent,'2 of 2');
 el.previous();
 assert.equal(el.counter.textContent,'1 of 2');
 el.nextStep();
 assert.equal(el.counter.textContent,'2 of 2');
 assert.equal(el.layer.parentElement,d.body,'the overlay remains viewport-rooted between steps');
 el.end();
 assert.equal(el.open,false);
 assert.equal(el.target,null);
 assert.equal(el.layer.isConnected,false);
 assert.ok(!target.classList.contains('ui-tour-target'));
 assert.equal(target.hasAttribute('aria-describedby'),false,'the original accessibility state is restored');
});

await test('tour skips targets hidden by CSS before opening the spotlight',()=>{
 const root=mount('<div id="tour-hidden-display" style="display:none">Hidden</div><div id="tour-hidden-visibility" style="visibility:hidden">Hidden</div><div id="tour-visible">Visible</div><ui-tour></ui-tour>');
 const el=root.querySelector('ui-tour');
 let skipped=0;el.addEventListener('ui-step-missing',()=>skipped++);
 el.steps=[
  {selector:'#tour-hidden-display',title:'Hidden by display'},
  {selector:'#tour-hidden-visibility',title:'Hidden by visibility'},
  {selector:'#tour-visible',title:'Visible'}
 ];
 assert.equal(el.start(),true);
 assert.equal(el._index,2,'the tour starts at the first visually available target');
 assert.equal(skipped,2);
 assert.equal(el.target.id,'tour-visible');
 el.end();
 root.remove();
});

await test('shortcut parser, formatter and binding cover platform modifiers and cleanup',()=>{
 assert.deepEqual(O.parseShortcut('Control+Shift+K').key,'k');
 assert.equal(O.formatShortcut('mod+shift+k',{isMac:false}),'Ctrl Shift K');
 assert.equal(Array.from(O.formatShortcutParts('meta+alt+left',{isMac:true})).join('|'),'⌘|⌥|←');
 const target=new w.EventTarget();let count=0;
 const off=O.bindShortcut(target,'ctrl+shift+k',()=>count++,{isMac:false});
 const event=new w.KeyboardEvent('keydown',{key:'k',code:'KeyK',ctrlKey:true,shiftKey:true,cancelable:true});
 target.dispatchEvent(event);assert.equal(count,1);assert.equal(event.defaultPrevented,true);
 off();target.dispatchEvent(new w.KeyboardEvent('keydown',{key:'k',ctrlKey:true,shiftKey:true}));assert.equal(count,1);
 assert.equal(O.matchesShortcut(new w.KeyboardEvent('keydown',{key:'k',ctrlKey:true,shiftKey:true,repeat:true}),'ctrl+shift+k',{isMac:false}),false);
 assert.equal(O.parseShortcut('ctrl+unknownmodifier+k'),null);
 assert.equal(O.matchesShortcut(new w.KeyboardEvent('keydown',{key:' ',code:'Space',ctrlKey:true}), 'ctrl+space', {isMac:false}),true);
});
await test('toolbar implements roving focus and restores original tabindex on removal',async()=>{
 const root=mount('<ui-toolbar label="Text formatting"><ui-button id="bold">Bold</ui-button><button id="italic" tabindex="4">Italic</button></ui-toolbar>');
 await tick(0);
 const toolbar=root.querySelector('ui-toolbar');
 const bold=toolbar.querySelector('#bold button'),italic=toolbar.querySelector('#italic');
 assert.equal(toolbar.getAttribute('role'),'toolbar');assert.equal(bold.tabIndex,0);assert.equal(italic.tabIndex,-1);
 bold.focus();bold.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true}));
 assert.equal(d.activeElement,italic);
 toolbar.remove();assert.equal(italic.getAttribute('tabindex'),'4');
 const inputRoot=mount('<ui-toolbar label="Editor"><input id="editable" value="text"><ui-button>Done</ui-button></ui-toolbar>');
 const input=inputRoot.querySelector('#editable');input.focus();
 const arrow=new w.KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true,cancelable:true});
 input.dispatchEvent(arrow);
 assert.equal(arrow.defaultPrevented,false,'toolbar leaves text-editing arrows to editable controls');
 assert.equal(d.activeElement,input);
 inputRoot.remove();
});
await test('context menu opens at a point, selects and closes with safe accessible state',()=>{
 const root=mount('<div id="context-target" tabindex="0">Canvas</div><ui-context-menu id="ctx" for="#context-target"><ui-menu-item value="rename" label="Rename"></ui-menu-item><ui-menu-item value="delete" label="Delete" disabled></ui-menu-item></ui-context-menu>');
 const target=root.querySelector('#context-target'),menu=root.querySelector('#ctx');
 assert.equal(target.getAttribute('aria-haspopup'),'menu');
 let selected='';menu.addEventListener('ui-select',(event)=>selected=event.detail.value);
 assert.equal(menu.openAt(24,32,target),true);assert.equal(menu.open,true);assert.equal(menu.items.length,1);
 menu.items[0].click();assert.equal(selected,'rename');assert.equal(menu.open,false);assert.equal(d.activeElement,target,'selection returns focus to the invoking target');
 menu.openAt(24,32,target);menu.panel.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true}));
 assert.equal(menu.open,false);
 root.remove();
});
await test('context menu resolves a target inserted later and restores original target ARIA state',async()=>{
 const menu=d.createElement('ui-context-menu');menu.setAttribute('for','#late-context-target');
 menu.innerHTML='<ui-menu-item label="Open"></ui-menu-item>';d.body.append(menu);
 const target=d.createElement('div');target.id='late-context-target';target.setAttribute('aria-haspopup','dialog');target.setAttribute('aria-controls','previous-controls');target.setAttribute('aria-expanded','false');d.body.append(target);
 await tick(0);
 assert.equal(target.getAttribute('aria-haspopup'),'menu');
 assert.equal(target.getAttribute('aria-controls'),menu.panel.id);
 menu.openAt(12,12,target);assert.equal(target.getAttribute('aria-expanded'),'true');
 menu.remove();
 assert.equal(target.getAttribute('aria-haspopup'),'dialog');
 assert.equal(target.getAttribute('aria-controls'),'previous-controls');
 assert.equal(target.getAttribute('aria-expanded'),'false');
 assert.equal(target.hasAttribute('tabindex'),false,'the automatically added tab stop is removed');
 target.remove();
});
await test('menubar opens dropdowns and moves focus between menu triggers',()=>{
 const root=mount('<ui-menubar label="Application"><ui-dropdown><ui-button slot="trigger">File</ui-button><ui-menu-item value="new" label="New"></ui-menu-item></ui-dropdown><ui-dropdown><ui-button slot="trigger">Edit</ui-button><ui-menu-item value="copy" label="Copy"></ui-menu-item></ui-dropdown></ui-menubar>');
 const bar=root.querySelector('ui-menubar'),menus=[...bar.children],triggers=menus.map(menu=>menu.trigger.querySelector('button'));
 assert.equal(bar.getAttribute('role'),'menubar');
 assert.doesNotMatch(bar.textContent, /\\bnull\\b/, 'optional menu icon and shortcut slots never render literal null text');
 assert.equal(menus[0].querySelector('ui-menu-item')?.textContent, 'New');
 assert.doesNotMatch(bar.textContent, /\\bnull\\b/, 'optional menu icon and shortcut slots never render literal null text');
 assert.equal(menus[0].querySelector('ui-menu-item')?.textContent, 'New');
 triggers[0].focus();
 triggers[0].dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true}));
 assert.equal(d.activeElement,triggers[1]);
 triggers[1].dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true,cancelable:true}));
 assert.equal(d.activeElement,triggers[0]);
 triggers[0].dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true,cancelable:true}));
 assert.equal(menus[0].open,true);assert.equal(d.activeElement,menus[0].items[0]);
 menus[0].hide();root.remove();
});
await test('navigation menu rejects unsafe URLs and supports nested keyboard navigation',()=>{
 const nav=d.createElement('ui-navigation-menu');
 nav.items=[{label:'Home',href:'/'},{label:'Unsafe',href:'javascript:alert(1)'},{label:'Products',children:[{label:'One',href:'/one'}]}];
 d.body.append(nav);
 assert.equal(nav.querySelectorAll('a[href]').length,2);
 assert.equal(nav.querySelector('.ui-navigation-menu__label').textContent,'Unsafe');
 const trigger=nav.querySelector('.ui-navigation-menu__trigger');
 trigger.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true,cancelable:true}));
 assert.equal(trigger.getAttribute('aria-expanded'),'true');
 assert.equal(d.activeElement.getAttribute('href'),'/one');
 d.activeElement.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));
 assert.equal(trigger.getAttribute('aria-expanded'),'false');
 const cyclic={label:'Cycle'};cyclic.children=[cyclic];
 nav.items=[cyclic];
 assert.equal(nav.querySelectorAll('.ui-navigation-menu__item').length,1,'cyclic menu data is truncated without recursion');
 nav.setAttribute('orientation','vertical');
 nav.items=[{label:'Group',children:[{label:'Nested',href:'/nested'}]}];
 const verticalTrigger=nav.querySelector('.ui-navigation-menu__trigger');
 verticalTrigger.focus();
 verticalTrigger.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true}));
 assert.equal(verticalTrigger.getAttribute('aria-expanded'),'true','vertical navigation opens submenus with ArrowRight');
 assert.equal(d.activeElement.getAttribute('href'),'/nested');
 d.activeElement.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true,cancelable:true}));
 assert.equal(verticalTrigger.getAttribute('aria-expanded'),'false','ArrowLeft closes a nested navigation group');
 nav.setAttribute('items',JSON.stringify([{label:'Updated',href:'/updated'}]));
 assert.equal(nav.querySelector('a[href="/updated"]')?.textContent,'Updated');
 nav.remove();
});
await test('shortcut display reflects shortcut text and accessible label',()=>{
 const shortcut=mount('<ui-shortcut shortcut="ctrl+shift+p"></ui-shortcut>').querySelector('ui-shortcut');
 assert.equal(shortcut.getAttribute('role'),'img');assert.equal(shortcut.getAttribute('aria-label'),'Ctrl Shift P');
 assert.equal(shortcut.querySelectorAll('kbd').length,3);
 shortcut.shortcut='invalid+modifier+q';assert.equal(shortcut.hidden,true);
});
await test('calendar safely handles observed attributes before its initial view is ready',()=>{
 const calendar=d.createElement('ui-calendar');
 d.body.append(calendar);
 const viewDate=calendar._viewDate;
 calendar.replaceChildren();
 calendar._viewDate=undefined;
 assert.doesNotThrow(()=>calendar.setAttribute('label','Calendar'));
 assert.equal(calendar.querySelector('.ui-calendar'),null,'an uninitialized calendar defers rendering');
 calendar._viewDate=viewDate;
 calendar.render();
 assert.ok(calendar.querySelector('.ui-calendar'),'calendar renders after its view is initialized');
 calendar.remove();
});
await test('calendar supports date bounds, disabled dates, selection and keyboard focus',()=>{
 const calendar=d.createElement('ui-calendar');
 calendar.value='2026-11-11';calendar.setAttribute('min','2026-11-10');calendar.setAttribute('max','2026-11-20');calendar.disabledDates=['2026-11-19'];
 d.body.append(calendar);
 assert.equal(calendar.querySelector('[data-date="2026-11-09"]').disabled,true);
 assert.equal(calendar.querySelector('[data-date="2026-11-19"]').disabled,true);
 assert.equal(calendar.isDisabled(new Date(2026,10,20,23,59)),false,'the max date remains valid at any time on that local day');
 assert.equal(calendar.select(new Date(NaN)),false,'invalid Date objects cannot become calendar values');
 const day=calendar.querySelector('[data-date="2026-11-11"]');
 day.focus();day.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowDown',bubbles:true,cancelable:true}));
 assert.equal(d.activeElement.dataset.date,'2026-11-18');
 let changed='';calendar.addEventListener('ui-change',(event)=>changed=event.detail.value);
 d.activeElement.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
 assert.equal(calendar.value,'2026-11-18');assert.equal(changed,'2026-11-18');
 assert.equal(calendar.querySelector('[data-date="2026-11-18"]'),d.activeElement,'keyboard selection preserves focus after rendering');
 calendar.changeMonth(1);assert.match(calendar.querySelector('.ui-calendar__month').textContent,/December 2026/i);
 calendar.removeAttribute('min');calendar.removeAttribute('max');
 calendar.value='2024-01-31';
 const jan=calendar.querySelector('[data-date="2024-01-31"]');
 jan?.focus();
 jan?.dispatchEvent(new w.KeyboardEvent('keydown',{key:'PageDown',bubbles:true,cancelable:true}));
 assert.equal(d.activeElement.dataset.date,'2024-02-29','PageDown clamps at the leap-day boundary');
 calendar.remove();
});
await test('Kanban validates identities, moves cards and exposes keyboard move controls',()=>{
 const board=d.createElement('ui-kanban');
 board.data=[{id:'todo',title:'To do',items:[{id:'a',title:'First'},{id:'b',title:'Second'}]},{id:'doing',title:'In progress',items:[]}];
 d.body.append(board);
 let moved=null;board.addEventListener('ui-move',(event)=>moved=event.detail);
 assert.equal(board.moveCard('a','doing'),true);assert.equal(moved.to,'doing');
 assert.equal(board.data[1].items[0].id,'a');
 assert.throws(()=>{board.data=[{id:'one',items:[{id:'same',title:'One'}]},{id:'two',items:[{id:'same',title:'Two'}]}];},/unique/);
 assert.throws(()=>{board.data=[{id:'duplicate',items:[]},{id:'duplicate',items:[]}];},/column IDs must be unique/);
 board.data=[{id:'todo',title:'To do',items:[{id:'a',title:'First'}]},{id:'doing',title:'In progress',items:[]}];
 board.querySelector('[data-kanban-action="right"]').click();
 assert.equal(board.data[1].items[0].id,'a');
 assert.equal(board.querySelector('[data-kanban-action="right"]').getAttribute('disabled'),'');
 assert.equal(d.activeElement,board.querySelector('[data-kanban-action="left"]').button,'keyboard move leaves focus on an enabled action');
 board.data=[{id:'todo',title:'To do',items:[{id:'a',title:'A'},{id:'b',title:'B'},{id:'c',title:'C'}]}];
 const list=board.querySelector('.ui-kanban__list');
 const before=board.querySelector('[data-card-id="c"]');
 const drop=new w.Event('drop',{bubbles:true,cancelable:true});
 Object.defineProperty(drop,'dataTransfer',{value:{getData:()=> 'a'}});
 before.dispatchEvent(drop);
 assert.deepEqual(Array.from(board.data[0].items, (item)=>item.id),['b','a','c'],'drop before a later sibling accounts for the removed source index');
 board.remove();
});


await test('context menu hides its portal on disconnect and restores original target state',()=>{
 const root=mount('<button id="disconnect-target" aria-haspopup="dialog" aria-controls="old" aria-expanded="false">Actions</button><ui-context-menu id="disconnect-menu" for="#disconnect-target"><ui-menu-item label="Open"></ui-menu-item></ui-context-menu>');
 const target=root.querySelector('#disconnect-target'),menu=root.querySelector('#disconnect-menu');
 menu.openAt(20,20,target);
 assert.equal(menu.open,true);
 menu.remove();
 assert.equal(menu.panel.hidden,true);
 assert.equal(menu.panel.hasAttribute('data-open'),false);
 assert.equal(target.getAttribute('aria-haspopup'),'dialog');
 assert.equal(target.getAttribute('aria-controls'),'old');
 assert.equal(target.getAttribute('aria-expanded'),'false');
 root.remove();
});
await test('menubar restores roles and tabindex values after disconnect',()=>{
 const root=mount('<ui-menubar label="App"><button role="link" tabindex="3">File</button><button>Edit</button></ui-menubar>');
 const bar=root.querySelector('ui-menubar'),first=bar.querySelector('button');
 assert.equal(first.getAttribute('role'),'menuitem');
 bar.remove();
 assert.equal(first.getAttribute('role'),'link');
 assert.equal(first.getAttribute('tabindex'),'3');
 root.remove();
});
await test('shortcut binding ignores editable surfaces with an empty contenteditable attribute',()=>{
 const target=d.createElement('div');target.setAttribute('contenteditable','');d.body.append(target);target.focus();
 let count=0;
 const off=O.bindShortcut(d,'ctrl+shift+k',()=>count++,{isMac:false});
 const event=new w.KeyboardEvent('keydown',{key:'k',ctrlKey:true,shiftKey:true,bubbles:true,cancelable:true});
 target.dispatchEvent(event);
 assert.equal(count,0);
 off();target.remove();
});

console.log('Advanced component checks passed ('+passed+').');dom.window.close();
