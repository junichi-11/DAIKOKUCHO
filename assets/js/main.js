const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{ if(entry.isIntersecting) entry.target.classList.add('is-visible') })
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

document.querySelectorAll('[data-plan]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('[data-plan]').forEach(b=>b.classList.remove('active'));
    document.querySelectorAll('.plan-img').forEach(img=>img.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.plan).classList.add('active');
  });
});
