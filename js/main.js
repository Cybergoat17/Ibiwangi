document.querySelectorAll('[data-year]').forEach(el=>el.textContent='2025');

const navbar=document.querySelector('.navbar');
const menuToggle=document.querySelector('.menu-toggle');
const navLinks=document.querySelector('.nav-links');
window.addEventListener('scroll',()=>navbar?.classList.toggle('scrolled',window.scrollY>20));
menuToggle?.addEventListener('click',()=>{
  const open=navLinks.classList.toggle('open');
  document.body.classList.toggle('menu-open',open);
  menuToggle.setAttribute('aria-expanded',String(open));
  menuToggle.innerHTML=open?' <i class="fa-solid fa-xmark"></i>':' <i class="fa-solid fa-bars"></i>';
});
navLinks?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
  navLinks.classList.remove('open');
  document.body.classList.remove('menu-open');
  menuToggle?.setAttribute('aria-expanded','false');
}));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}});
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

const backTop=document.querySelector('.back-top');
window.addEventListener('scroll',()=>backTop?.classList.toggle('visible',window.scrollY>600));
backTop?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

document.querySelectorAll('[data-image-fallback]').forEach(img=>{
  img.addEventListener('error',()=>{
    img.removeAttribute('srcset');
    img.src='https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=75';
  },{once:true});
});

const today=new Date();
const localToday=new Date(today.getTime()-today.getTimezoneOffset()*60000).toISOString().split('T')[0];
document.querySelectorAll('input[type="date"]').forEach(input=>input.min=localToday);

function setFieldError(input,message){
  const field=input.closest('.field');
  if(!field)return;
  field.classList.toggle('invalid',!!message);
  const error=field.querySelector('.field-error');
  if(error)error.textContent=message||'';
  input.setAttribute('aria-invalid',message?'true':'false');
}

function validateForm(form){
  let valid=true;
  const required=form.querySelectorAll('[required]');
  required.forEach(input=>{
    let message='';
    if(input.type==='checkbox'){
      if(!input.checked)message='Please accept the terms and disclaimer.';
    }else if(!input.value.trim()){
      message='This field is required.';
    }else if(input.type==='email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)){
      message='Enter a valid email address.';
    }else if(input.type==='date'){
      if(input.value<localToday)message='Please select a future date.';
    }
    if(input.type==='checkbox'){
      const field=input.closest('.check-field');
      field?.classList.toggle('invalid',!!message);
      input.setAttribute('aria-invalid',message?'true':'false');
    }else setFieldError(input,message);
    if(message)valid=false;
  });
  const departure=form.querySelector('[name="departure"]');
  const returning=form.querySelector('[name="return"]');
  if(departure?.value&&returning?.value&&returning.value<departure.value){
    setFieldError(returning,'Return date must be after departure date.');
    valid=false;
  }
  return valid;
}

document.querySelectorAll('[data-frontend-form]').forEach(form=>{
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const status=form.querySelector('.form-status');
    status.className='form-status';
    if(!validateForm(form)){
      status.className='form-status error';
      status.textContent='Please review the highlighted fields.';
      status.scrollIntoView({behavior:'smooth',block:'nearest'});
      return;
    }
    status.className='form-status success';
    status.textContent='Your details are complete and ready to send. This website is not yet connected to a submission service.';
  });
  form.querySelectorAll('input,select,textarea').forEach(input=>{
    input.addEventListener('input',()=>{if(input.closest('.field'))setFieldError(input,'')});
  });
});
