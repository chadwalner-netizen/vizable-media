const nav=document.querySelector('.nav');function update(){nav.classList.toggle('scrolled',scrollY>35)}addEventListener('scroll',update,{passive:true});update();const form=document.querySelector('#inquiry');
if(form) form.addEventListener('submit',async e=>{
  e.preventDefault();
  const status=document.querySelector('#status');
  const button=form.querySelector('button[type="submit"]');
  if(button.disabled)return;
  if(form.dataset.ready!=='yes'){status.textContent='Preview only. No message was sent.';return;}
  const payload=new FormData(form);
  button.disabled=true;
  status.className='is-pending';
  status.textContent='Sending your request…';
  try {
    const response=await fetch(form.action,{method:'POST',body:payload,headers:{Accept:'application/json'}});
    if(!response.ok)throw new Error('Submission failed');
    form.reset();
    status.className='is-success';
    status.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m7.5 12 3 3 6-6"/></svg><span><strong>Request received!</strong><span>Thank you! We look forward to discussing your project.</span></span>';
  } catch(error){
    status.className='is-error';
    status.textContent='We couldn’t confirm delivery. Please try again or call the business directly.';
  } finally {button.disabled=false;}
});
const backtop=document.querySelector('.backtop');if(backtop){const syncTop=()=>{backtop.hidden=scrollY<400};addEventListener('scroll',syncTop,{passive:true});syncTop();backtop.addEventListener('click',()=>window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'}));}
