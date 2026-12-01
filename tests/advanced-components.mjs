import { JSDOM } from 'jsdom';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const dom = new JSDOM('<!doctype html><html data-ui-theme="dark"><body></body></html>', { runScripts:'outside-only', pretendToBeVisual:true, url:'http://localhost/' });
const w=dom.window,d=w.document; w.Element.prototype.scrollIntoView=()=>{}; w.eval(readFileSync('dist/omorphia.min.js','utf8'));
const O=w.Omorphia,mount=(html)=>{const root=d.createElement('div');root.innerHTML=html;d.body.append(root);return root;};
let passed=0;const test=async(name,fn)=>{await fn();passed++;console.log('  ✓ '+name);};
await new Promise(r=>setTimeout(r,0));
await test('registers and exports all advanced elements',()=>{
 const names=['UIBreadcrumbs','UIProgressRing','UISparkline','UIStatCard','UICopyButton','UIColorPicker','UIFileUpload','UICombobox','UIMultiSelect','UINumberInput','UIOtpInput','UIRichTextEditor','UIDataTable','UITreeView','UISplitPanel','UIStepper','UIStep','UITimeline','UITimelineItem','UIRating','UISkeleton','UIEmptyState','UITour'];
 for(const name of names)assert.equal(typeof O[name],'function',name);
 for(const tag of ['ui-breadcrumbs','ui-progress-ring','ui-sparkline','ui-stat-card','ui-copy-button','ui-color-picker','ui-file-upload','ui-combobox','ui-multi-select','ui-number-input','ui-otp-input','ui-rich-text-editor','ui-data-table','ui-tree-view','ui-split-panel','ui-stepper','ui-step','ui-timeline','ui-timeline-item','ui-rating','ui-skeleton','ui-empty-state','ui-tour'])assert.ok(w.customElements.get(tag),tag);
});
await test('breadcrumbs render safe links and announce the current page',()=>{
 const crumbs=d.createElement('ui-breadcrumbs');crumbs.items=[{label:'Home',href:'/'},{label:'Projects',href:'/projects'},{label:'Current project',href:'javascript:alert(1)'}];d.body.append(crumbs);
 assert.equal(crumbs.querySelectorAll('a').length,2);assert.equal(crumbs.querySelector('[aria-current="page"]').textContent,'Current project');
 assert.equal(crumbs.querySelectorAll('.ui-breadcrumbs__separator').length,2);crumbs.items=[{label:'Home',href:'/'},{label:'Current',current:true},{label:'Later',href:'/later'}];assert.equal(crumbs.querySelectorAll('[aria-current="page"]').length,1);assert.equal(crumbs.querySelector('[aria-current="page"]').textContent,'Current');crumbs.items=[];assert.equal(crumbs.hidden,true);crumbs.remove();
});
await test('progress ring clamps values and exposes progress semantics',()=>{
 const ring=d.createElement('ui-progress-ring');ring.setAttribute('label','Upload');ring.setAttribute('show-value','');ring.value=120;ring.max=100;d.body.append(ring);
 assert.equal(ring.getAttribute('role'),'progressbar');assert.equal(ring.getAttribute('aria-valuenow'),'100');assert.equal(ring.valueNode.textContent,'100%');
 ring.value=-4;assert.equal(ring.getAttribute('aria-valuenow'),'0');ring.remove();
});
await test('sparkline renders finite values and an accessible summary',()=>{
 const spark=d.createElement('ui-sparkline');spark.setAttribute('label','Weekly activity');spark.values=[2,5,3,8,4,NaN];d.body.append(spark);
 assert.equal(spark.line.getAttribute('points').split(' ').length,5);assert.equal(spark.getAttribute('role'),'img');assert.ok(spark.getAttribute('aria-label').startsWith('Weekly activity:'));
 spark.values=[];assert.equal(spark.line.getAttribute('points'),'');spark.remove();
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
 el.addEventListener('ui-copy',(event)=>{eventValue=event.detail.value;});
 assert.equal(await el.copy(),true);
 assert.equal(copied,'install command');
 assert.equal(eventValue,'install command');
 assert.equal(el.button.textContent,'Copied');
 assert.equal(el.status.textContent,'Copied','copy completion is announced to assistive technology');
 assert.equal(el.status.getAttribute('aria-live'),'polite');
 await new Promise(resolve=>setTimeout(resolve,30));
 assert.equal(el.button.textContent,'Copy');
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

 el.dial.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true}));
 assert.equal(el.value,'07:20','keyboard arrows adjust the active minute by the configured step');
 el.dial.dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
 assert.equal(el.getAttribute('value'),'07:20','Enter commits a keyboard-selected minute');
 el.disabled=true;
 assert.equal(el.pickDialAt(210,116,'minute'),false,'disabled time pickers ignore dial input');
 el.remove();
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
await test('file upload validates and preserves a valid file on invalid replacement',()=>{
 const el=mount('<ui-file-upload name="docs" accept=".pdf" multiple max-files="2" max-size="100"></ui-file-upload>').querySelector('ui-file-upload');
 assert.equal(el.addFiles([{name:'guide.pdf',type:'application/pdf',size:50},{name:'pic.png',type:'image/png',size:20},{name:'large.pdf',type:'application/pdf',size:200}]).length,1);
 assert.equal(el.files[0].name,'guide.pdf');assert.equal(el.error.hidden,false);assert.equal(el.removeFile(0),true);
 const one=mount('<ui-file-upload name="single" accept=".pdf"></ui-file-upload>').querySelector('ui-file-upload');
 one.addFiles([{name:'a.pdf',type:'',size:10}]);one.addFiles([{name:'bad.txt',type:'text/plain',size:10}]);
 assert.deepEqual(Array.from(one.files,f=>f.name),['a.pdf']);one.addFiles([{name:'b.pdf',type:'',size:10}]);assert.deepEqual(Array.from(one.files,f=>f.name),['b.pdf']);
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
await test('multi-select groups options and removes external chips',()=>{
 const el=mount('<ui-multi-select name="topics"><ui-option value="design" group="Work">Design</ui-option><ui-option value="code" group="Work">Code</ui-option></ui-multi-select>').querySelector('ui-multi-select');
 el.choose(el.options[0]);el.choose(el.options[1]);assert.deepEqual(Array.from(el.value),['design','code']);assert.equal(el.chipBar.querySelectorAll('.ui-multi-chip').length,2);
 assert.equal(el.chipBar.closest('button'),null);assert.ok(el.list.querySelector('.ui-select-group'));el.chipBar.querySelector('button').click();assert.deepEqual(Array.from(el.value),['code']);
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
await test('rich text editor sanitizes markup and unsafe links',()=>{
 const el=mount('<ui-rich-text-editor name="body"></ui-rich-text-editor>').querySelector('ui-rich-text-editor');
 el.value='<p>Hello <strong>world</strong><script>alert(1)</script><a href="javascript:alert(1)" onclick="alert(2)">link</a></p>';
 assert.match(el.value,/<strong>world<\/strong>/);assert.doesNotMatch(el.value,/script|javascript:|onclick/i);assert.equal(el.setLink('javascript:alert(1)'),false);
 assert.equal(el.hiddenValue.value,el.value);
});
await test('data table filters, sorts, paginates, hides columns and selects rows',()=>{
 const el=mount('<ui-data-table page-size="2" selectable sortable filterable></ui-data-table>').querySelector('ui-data-table');
 el.columns=[{key:'name',label:'Name'},{key:'rank',label:'Rank'}];el.data=[{name:'Beta',rank:2},{name:'Alpha',rank:1},{name:'Gamma',rank:3}];
 el.setFilter('alpha');assert.equal(el.filteredRows.length,1);el.setFilter('');el._sort={key:'rank',direction:'asc'};el.render();assert.equal(el.filteredRows[0].row.name,'Alpha');
 const rankToggle=Array.from(el.columnOptions.querySelectorAll('ui-checkbox')).find(item=>item.getAttribute('label')==='Rank');
 assert.ok(rankToggle,'column visibility uses the custom checkbox');rankToggle.control.click();
 assert.equal(el._visible.has('rank'),false);assert.equal(el.table.querySelectorAll('thead th[aria-sort]').length,1);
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
 const press=(id,key)=>{
  const row=[...el.root.querySelectorAll('[data-node-id]')].find((item)=>item.dataset.nodeId===id);
  row.dispatchEvent(new w.KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}));
 };
 press('root','ArrowRight');
 assert.ok(el.expanded.includes('root'));
 assert.equal(d.activeElement.dataset.nodeId,'one','expanding moves focus to the first child');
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
});
await test('split panel supports bounded pointer and keyboard sizing with persistence',()=>{
 const el=mount('<ui-split-panel direction="horizontal" sizes="40,60" storage-key="test-panel"><div slot="start">Left</div><div slot="end">Right</div></ui-split-panel>').querySelector('ui-split-panel');
 assert.equal(el.ratio,40);el.ratio=65;assert.equal(el.start.style.flexBasis,'65%');el.persist();assert.equal(w.localStorage.getItem('omorphia:split:test-panel'),'65');
 el.separator.dispatchEvent(new w.KeyboardEvent('keydown',{key:'ArrowLeft',bubbles:true,cancelable:true}));assert.equal(el.ratio,63);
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
console.log('Advanced component checks passed ('+passed+').');dom.window.close();
