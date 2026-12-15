const one = selector => document.querySelector(selector)
document.querySelectorAll('.btn').forEach(el => el.insertAdjacentHTML('beforeend','<svg aria-hidden="true"><use href="#arrow"/></svg>'))
document.querySelectorAll('.book').forEach(el => el.onclick = () => one('#booking').showModal())
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close()
  dialog.onclick = e => { if(e.target === dialog) dialog.close() }
})
const menu = one('.menu')
function navigation(open){
  one('nav').classList.toggle('show',open)
  menu.setAttribute('aria-expanded',String(open))
  menu.textContent = open ? '×' : '☰'
}
menu.onclick = () => navigation(!one('nav').classList.contains('show'))
one('nav').onclick = () => navigation(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape') navigation(false)})
const scenes = [['chair',one('#scene').alt],['waiting','Clinic waiting room'],['consultation','Consultation desk at Seva Dental Clinic']]
let index = 0
document.querySelectorAll('.slides button').forEach((button,i)=>button.onclick = ()=>{
  index = (index + (i ? 1 : -1) + scenes.length) % scenes.length
  const [file,description] = scenes[index]
  one('#scene').src = 'assets/'+file+'.webp'
  one('#scene').alt = description
  one('.slides span').textContent = '0'+(index+1)+' / 03'
})
document.querySelectorAll('[data-case]').forEach(button=>button.onclick = ()=>{
  one('#photo h3').textContent = button.textContent
  one('#photo img').src = 'assets/'+button.dataset.case+'.webp'
  one('#photo img').alt = button.textContent+' before and after'
  one('#photo').showModal()
})
