'use client';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { services } from '@/lib/content';
import { validateEnquiry } from '@/lib/enquiry';
import { PhoneInput } from '@/components/phone-input';
import { Select } from '@/components/select';

const serviceLabels:Record<string,string>={
 'international-market-entry':'Market entry',
 'international-representation':'Market representation',
 'strategic-partnerships':'Strategic partnerships',
 'growth-corporate-advisory':'Growth advisory',
};

export function EnquiryForm({local,selected}:{local:boolean;selected:string}){
 const [errors,setErrors]=useState<Record<string,string>>({});
 const [status,setStatus]=useState('');
 const [failed,setFailed]=useState(false);
 const [busy,setBusy]=useState(false);
 const formRef=useRef<HTMLFormElement>(null);
 const statusRef=useRef<HTMLDivElement>(null);

 async function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();
  if(busy)return;
  setStatus('');
  const form=e.currentTarget;
  const fields=new FormData(form);
  const input=Object.fromEntries(fields);
  const payload={...input,privacy:fields.get('privacy')==='on'};
  const result=validateEnquiry(payload);
  setErrors(result.errors);
  if(Object.keys(result.errors).length){
   const first=Object.keys(result.errors)[0];
   form.querySelector<HTMLElement>(`[name="${first}"]:not([type=hidden]),[name="${first}"]+button`)?.focus();
   return;
  }
  setBusy(true);
  try{
   const response=await fetch('/api/enquiry',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
   const body=await response.json();
   if(!response.ok){setErrors(body.errors||{});setFailed(true);setStatus(body.error||'Please check the highlighted fields.');}
   else{setFailed(false);setStatus(body.message);form.reset();}
  }catch{setFailed(true);setStatus('We could not connect. Please try again.');}
  finally{
   setBusy(false);
   requestAnimationFrame(()=>{statusRef.current?.focus({preventScroll:true});statusRef.current?.scrollIntoView({block:'center'});});
  }
 }

 const error=(name:string)=>errors[name]?<span className="field-error" id={name+'-error'}>{errors[name]}</span>:null;
 const textField=(name:string,label:string,required=false,placeholder?:string)=><label className="field" htmlFor={name} key={name}>
  <span>{label}{required?' *':' (optional)'}</span>
  <input id={name} name={name} type={name==='email'?'email':'text'} required={required} autoComplete={name==='name'?'name':name==='email'?'email':name==='organisation'?'organization':'off'} spellCheck={name==='email'?false:undefined} maxLength={name==='email'?254:name==='name'?100:name==='organisation'?160:120} placeholder={placeholder} aria-invalid={!!errors[name]} aria-describedby={errors[name]?name+'-error':undefined}/>
  {error(name)}
 </label>;

 return <form ref={formRef} onSubmit={submit} noValidate aria-busy={busy} aria-label="Contact Veda Group">
  {local&&<div className="status">Local preview. Use sample details only. This form does not send or save enquiries.</div>}
  {status&&<div ref={statusRef} tabIndex={-1} className={'status'+(failed?' error':'')} role={failed?'alert':'status'}>{status}</div>}
  <fieldset className="enquiry-group"><legend>Your details</legend><div className="form-grid">
   {textField('name','Full name',true)}
   {textField('email','Business email',true)}
   <PhoneInput errors={errors}/>
   {textField('organisation','Organisation')}
  </div></fieldset>
  <fieldset className="enquiry-group"><legend>Your plans</legend><div className="form-grid">
   {textField('market','Market of interest',false,'United Kingdom, UAE or India…')}
   <div className="field"><label id="service-label" htmlFor="service-trigger">How can we help? (optional)</label>
    <Select id="service" name="service" labelId="service-label" defaultValue={services.some(s=>s.slug===selected)?selected:''} options={[{value:'',label:'Not sure yet',hint:'We can help you identify the right fit.'},...services.map(s=>({value:s.slug,label:serviceLabels[s.slug]||s.title,hint:s.summary}))]} describedBy={errors.service?'service-error':undefined} invalid={!!errors.service}/>
    {error('service')}
   </div>
   <label className="field wide" htmlFor="message"><span>What would you like to explore? *</span>
    <textarea name="message" id="message" required minLength={20} maxLength={3000} aria-invalid={!!errors.message} aria-describedby={errors.message?'message-hint message-error':'message-hint'}/>
    <span id="message-hint" className="form-footnote">20 to 3,000 characters. Please avoid confidential information.</span>{error('message')}
   </label>
  </div></fieldset>
  <div className="honeypot" aria-hidden="true"><label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
  <label className="checkbox"><input type="checkbox" name="privacy" required aria-invalid={!!errors.privacy} aria-describedby={errors.privacy?'privacy-error':undefined}/><span>{local?'I understand this is a local test and have read the':'I have read the'} <Link href="/privacy">privacy information</Link>. *</span></label>
  {error('privacy')}
  <div className="submit-row"><button className="button" type="submit" disabled={busy}>{busy?'Submitting…':local?'Submit test enquiry':'Send enquiry'}</button><p className="form-footnote">* Required fields. Every enquiry is assessed for suitability.</p></div>
 </form>;
}
