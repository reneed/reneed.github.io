/*
 * Device Trust Studio — fictional product model.
 * This is a pedagogical routing simulator, NOT a fraud detector, identity
 * provider, telecommunications integration, or payment authorizer.
 * No real device data, production thresholds, or employer rules are used.
 */
(function(root) {
  'use strict';
  const SCENARIOS = Object.freeze([
    {id:'returning', title:'Returning customer', subtitle:'Consistent device & phone context', device:'recognized', phone:'corroborated', intent:'established', journey:'payment'},
    {id:'new-device', title:'New device', subtitle:'A legitimate customer changes phones', device:'new', phone:'corroborated', intent:'established', journey:'wallet'},
    {id:'unavailable', title:'Missing phone context', subtitle:'A signal is temporarily unavailable', device:'recognized', phone:'unavailable', intent:'established', journey:'sign-in'},
    {id:'conflict', title:'Conflicting evidence', subtitle:'Independent review is needed', device:'unknown', phone:'conflicting', intent:'unestablished', journey:'payment'},
    {id:'intent', title:'Unconfirmed intent', subtitle:'Context alone cannot establish consent', device:'recognized', phone:'corroborated', intent:'unestablished', journey:'payment'},
    {id:'unknown', title:'Unknown device', subtitle:'Insufficient device history', device:'unknown', phone:'unavailable', intent:'established', journey:'wallet'}
  ].map(Object.freeze));
  const FIELDS = Object.freeze({
    device: Object.freeze(['recognized','new','unknown']),
    phone: Object.freeze(['corroborated','unavailable','conflicting']),
    intent: Object.freeze(['established','unestablished']),
    journey: Object.freeze(['sign-in','wallet','payment'])
  });
  const ROUTES = Object.freeze({
    standard: Object.freeze({label:'Standard verification', message:'Continue to the normal verification process. This is not payment approval.', tone:'green', next:'Perform the normal product verification; separately assess transaction and account risk.'}),
    stepup: Object.freeze({label:'Additional verification', message:'Use an independent verification path before continuing.', tone:'amber', next:'Offer an accessible alternate verification or recovery channel; do not rely on the phone signal alone.'}),
    review: Object.freeze({label:'Pause & review', message:'Resolve conflicting or incomplete evidence before continuing.', tone:'red', next:'Pause the simulated request and send it for independent review or customer support.'})
  });
  const JOURNEYS = Object.freeze({'sign-in':'Sign in','wallet':'Add a card to a wallet','payment':'Send a payment'});
  function decide(input, policy='adaptive') {
    if (!input || !['adaptive','independent'].includes(policy)) throw new TypeError('Invalid scenario or policy');
    for (const field of Object.keys(FIELDS)) {
      if (!FIELDS[field].includes(input[field])) throw new RangeError('Invalid '+field);
    }
    // These categories illustrate UX routing, not real-world security logic.
    const reasons = [];
    const evidence = [
      {name:'Device context', status:input.device==='recognized'?'consistent':'uncertain', description:input.device==='recognized'?'Recognized in the fictional scenario.':input.device==='new'?'No prior history on this device.':'Device history could not be established.'},
      {name:'Phone assurance', status:input.phone==='corroborated'?'consistent':input.phone==='conflicting'?'conflict':'uncertain', description:input.phone==='corroborated'?'A simulated external source reports corroborating context.':input.phone==='unavailable'?'No phone context is available; absence is not proof of fraud.':'The simulated phone evidence conflicts with the context.'},
      {name:'Customer intent', status:input.intent==='established'?'consistent':'uncertain', description:input.intent==='established'?'The fictional user intent has been established.':'Intent has not been established; context cannot replace consent.'}
    ];
    if (input.phone==='conflicting') reasons.push('Conflicting evidence requires independent review.');
    if (input.intent==='unestablished') reasons.push('Customer intent must be established; device and phone signals cannot replace it.');
    if (input.device!=='recognized') reasons.push('A new or unknown device requires more context.');
    if (input.phone==='unavailable') reasons.push('Missing phone context calls for an alternate path, not a fraud label.');
    let route;
    if (input.phone==='conflicting' || input.intent==='unestablished') route='review';
    else if (policy==='independent' || input.device!=='recognized' || input.phone==='unavailable') route='stepup';
    else route='standard';
    if (policy==='independent' && route!=='review') reasons.push('The independent-verification policy adds an independent check for all eligible cases.');
    if (!reasons.length) reasons.push('The fictional context is consistent; normal verification still applies.');
    return Object.freeze({route, ...ROUTES[route], reasons, evidence, journey:JOURNEYS[input.journey]});
  }
  function summarize(scenarios, policy) {
    return scenarios.reduce((counts, scenario) => {
      counts[decide(scenario,policy).route]++;
      return counts;
    },{standard:0,stepup:0,review:0});
  }
  const api=Object.freeze({SCENARIOS,FIELDS,ROUTES,JOURNEYS,decide,summarize});
  if(typeof module==='object' && module.exports) module.exports=api;
  else root.DeviceTrust=api;
})(typeof globalThis==='object'?globalThis:this);
