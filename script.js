const buttons = document.querySelectorAll('.nav-btn');
const pages = document.querySelectorAll('.page');


buttons.forEach(btn =>{
btn.addEventListener('click', ()=>{
const name = btn.dataset.open;


pages.forEach(p =>{
p.classList.remove('active');
if(p.id === name) p.classList.add('active');
});
});
});