/* Device Trust Studio. A client-side, fictional banking workflow.
 * The only inputs are synthetic scenario labels. No data is sent or collected.
 * A "successful verification" button is a demo UI event, not authentication.
 */
(function () {
  'use strict';
  const model=window.DeviceTrust;
  const elem=id=>document.getElementById(id);
  if(!model){elem('phone-content').textContent='The example routing engine did not load.';return;}
  const {SCENARIOS,decide}=model;
  const presets=[
    ['returning','Trusted session','Familiar context'],
    ['new-device','New device','Changed phone'],
    ['unavailable','Phone signal missing','Signal unavailable'],
    ['conflict','Conflicting evidence','Needs review'],
    ['intent','Unconfirmed intent','Consent not established']
  ].map(([id,title,desc])=>({id,title,desc,original:SCENARIOS.find(s=>s.id===id)}));
  if(presets.some(p=>!p.original)){elem('phone-content').textContent='Scenario definitions are unavailable.';return;}
  const actions={
    payment:{title:'Send money',action:'Send payment',review:'Review payment',recipient:'Alex Rivera',avatar:'AR',summary:'Sample recipient',amount:'$125.00',lineName:'From',lineValue:'Sample checking • 0428',primary:'Continue securely',receipt:'Demo transfer complete',receiptBody:'The fictional verification step succeeded. No money was moved.'},
    wallet:{title:'Add to wallet',action:'Add card',review:'Review wallet setup',recipient:'Harborline debit card',avatar:'DC',summary:'Fictional card • 7816',amount:'Digital wallet',lineName:'Card',lineValue:'Sample debit • 7816',primary:'Continue securely',receipt:'Demo card added',receiptBody:'The sample wallet setup is complete. No real card was provisioned.'},
    'sign-in':{title:'Sign in',action:'Sign in',review:'Review sign-in',recipient:'Jordan Lee',avatar:'JL',summary:'Sample customer',amount:'Sign in',lineName:'Account',lineValue:'Demo identity',primary:'Continue securely',receipt:'Demo session verified',receiptBody:'The simulated sign-in is complete. No account was accessed.'}
  };
  let state={preset:presets[0],session:1,journey:null,phase:'home',result:null,events:[]};
  const event=(title,phase)=>state.events.push({title,phase});
  const node=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el;};
  const text=(id,t)=>{elem(id).textContent=t;};
  function button(label,cls,cb){
    const el=node('button',cls,label);el.type='button';el.addEventListener('click',cb);return el;
  }
  function reset(preset=state.preset){
    state={preset,session:state.session+1,journey:null,phase:'home',result:null,events:[]};
    render();
  }
  function begin(journey){
    if(!actions[journey]||state.phase!=='home')return;
    state.journey=journey;state.phase='review';event('Customer opened '+actions[journey].action.toLowerCase(),'Request');render();
  }
  function evaluate(){
    if(state.phase!=='review')return;
    state.result=decide({...state.preset.original,journey:state.journey},'adaptive');
    event('Fictional request submitted','Request');
    event('Simulated device, phone and intent evidence evaluated','Context');
    event(state.result.label+' selected','Route');
    state.phase=state.result.route==='review'?'held':'verify';
    if(state.phase==='held')event('Demo request paused for independent review','Review');
    render();
  }
  function finishVerification(){
    if(state.phase!=='verify'||!state.result||state.result.route==='review')return;
    state.phase='done';
    event('Successful verification event simulated','Demo only');
    event('Demo customer journey completed','Complete');
    render();
  }
  function detailsLine(label,value){
    const el=node('div','detail-line');el.append(node('span','',label),node('strong','',value));return el;
  }
  function phoneAction(symbol,label,desc,cb){
    const b=button('','app-action',cb);const icon=node('span','act-icon',symbol);icon.setAttribute('aria-hidden','true');
    const group=node('div','');group.append(node('span','',label),node('small','',desc));
    const arrow=node('span','','›');arrow.setAttribute('aria-hidden','true');b.append(icon,group,arrow);return b;
  }
  function renderPhone(){
    const p=elem('phone-content');p.replaceChildren();
    const a=state.journey?actions[state.journey]:null;
    if(state.phase==='home'){
      p.append(node('h3','','Hi, Jordan.'));
      const balance=node('div','balance-card');balance.append(node('small','','Sample checking balance'),node('strong','','$3,842.50'),node('p','','Account ending 0428 · Demo funds'));
      p.append(balance,node('p','','Choose what you want to do.'));
      p.append(phoneAction('↗','Send money','Make a fictional payment',()=>begin('payment')),
        phoneAction('▤','Add to wallet','Set up a sample debit card',()=>begin('wallet')),
        phoneAction('◎','Sign in','Start a demo sign-in',()=>begin('sign-in')));
      return;
    }
    if(state.phase==='review'){
      p.append(button('‹ Back to home','text-link',()=>reset()),node('h3','screen-heading',a.review));
      const recipient=node('div','recipient');const info=node('div','');info.append(node('strong','',a.recipient),node('small','',a.summary));
      recipient.append(node('div','avatar',a.avatar),info);
      p.append(recipient,node('div','amount',a.amount),detailsLine(a.lineName,a.lineValue),detailsLine('Fee','None'));
      const note=node('div','verify-box');note.append(node('b','','Protected action'),node('span','','The assurance console will assess synthetic device and phone context.'));
      p.append(note,button(a.primary,'phone-cta',evaluate));return;
    }
    if(state.phase==='verify'){
      const stepup=state.result.route==='stepup';
      p.append(node('div','state-ic'+(stepup?' amber':''),stepup?'!':'✓'),node('h3','screen-heading',stepup?'One more check':'Confirm it’s you'));
      p.append(node('p','',stepup?'Some context is missing or unfamiliar. Use an independent verification step.':'Your fictional session has consistent context. Complete the normal verification step.'));
      const note=node('div','verify-box');note.append(node('b','',stepup?'Independent verification':'Standard verification'),node('span','','This button simulates a successful verification event. No real credential, biometric, or code is collected.'));
      p.append(note,button('Simulate successful verification','phone-cta',finishVerification),button('Cancel request','phone-secondary',()=>reset()));
      return;
    }
    if(state.phase==='held'){
      p.append(node('div','state-ic red','Ⅱ'),node('h3','screen-heading','Request on hold'),node('p','','The fictional context is conflicting or intent is not confirmed. We cannot continue this request.'));
      const note=node('div','verify-box');note.append(node('b','','Next step: independent review'),node('span','','A real service would offer an accessible support or recovery channel. No payment or account action is completed.'));
      p.append(note,button('Return to home','phone-cta',()=>reset()));
      return;
    }
    if(state.phase==='done'){
      p.append(node('div','state-ic','✓'),node('h3','screen-heading',a.receipt),node('div','success-amount',a.amount),node('p','',a.receiptBody));
      const note=node('div','verify-box');note.append(node('b','','Demo receipt'),node('span','','Session DTS-'+String(state.session).padStart(3,'0')+' · Fictional outcome'));
      p.append(note,button('Back to home','phone-cta',()=>reset()));
    }
  }
  function renderConsole(){
    text('session-id','DTS-'+String(state.session).padStart(3,'0'));
    text('session-action',state.journey?actions[state.journey].action:'Waiting');
    text('session-phase',{home:'Home',review:'Review request',verify:'Verify customer',held:'Review queue',done:'Demo completed'}[state.phase]);
    const result=state.result;
    const status=elem('session-status'), card=elem('route-card');
    status.className='status'+(result?' '+result.tone:'');card.className='route-card'+(result?' '+result.tone:'');
    status.textContent=state.phase==='home'?'Idle':state.phase==='review'?'Request prepared':state.phase==='done'?'Demo complete':state.phase==='held'?'Paused':'Verification required';
    const signals=elem('signals');signals.replaceChildren();
    if(result){
      const display={consistent:['Consistent','green'],uncertain:['Needs context','amber'],conflict:['Conflict','red']};
      result.evidence.forEach(signal=>{
        const [label,tone]=display[signal.status], item=node('div','signal');
        item.append(node('span','name',signal.name),node('span','value '+tone,label),node('small','',signal.description));
        signals.append(item);
      });
      text('route-icon',{green:'✓',amber:'!',red:'Ⅱ'}[result.tone]);
      text('route-title',result.label);text('route-reason',result.reasons[0]+' '+(state.phase==='done'?'The required demo step is now complete.':''));
    }else{
      ['Device context','Phone assurance','Customer intent'].forEach(name=>{
        const item=node('div','signal');item.append(node('span','name',name),node('span','value','Pending'),node('small','','Waiting for fictional request'));signals.append(item);
      });
      text('route-icon','…');text('route-title','Awaiting a request');text('route-reason','Start an action in the customer app to evaluate fictional context.');
    }
    const events=elem('events');events.replaceChildren();
    if(!state.events.length){events.append(node('li','event-empty','No session activity.'));return;}
    state.events.forEach((ev,index)=>{
      const li=node('li','');const dot=node('i','event-dot');dot.setAttribute('aria-hidden','true');li.append(dot,node('strong','',ev.title),node('small','',String(index+1).padStart(2,'0')+' · '+ev.phase));events.append(li);
    });
  }
  const bar=elem('scenario-bar');const choices=new Map();
  presets.forEach(preset=>{
    const btn=button('','scenario',()=>reset(preset));btn.append(node('strong','',preset.title),node('span','',preset.desc));btn.setAttribute('aria-pressed','false');bar.append(btn);choices.set(preset.id,btn);
  });
  function render(){
    choices.forEach((btn,id)=>btn.setAttribute('aria-pressed',String(state.preset.id===id)));
    renderPhone(); renderConsole();
  }
  elem('reset').addEventListener('click',()=>reset(presets[0]));
  render();
})();
