// Os dados são carregados pelo script anterior no HTML.
const el=(tag,cls,text)=>{const node=document.createElement(tag);if(cls)node.className=cls;if(text)node.textContent=text;return node};
const grid=document.querySelector('#project-grid'), dialog=document.querySelector('#case-dialog'), content=document.querySelector('#case-content');
let trigger=null;
const symbols=['ANDROID','REST / OS','SEARCH','CRUD','PETS','API / DB'];
function visual(p){
 const box=el('div','visual');
 if(p.images.length){const image=el('img');image.src=p.images[0].src;image.alt=p.images[0].alt;image.loading='lazy';box.append(image)}
 else {const placeholder=el('div','placeholder');placeholder.append(el('span','placeholder-code',symbols[Number(p.number)-1]||'DEV'),el('small','','Captura real a adicionar'));box.append(placeholder)}
 box.append(el('span','visual-num','PROJETO / '+p.number));return box;
}
function tags(items){const list=el('ul','tags');items.forEach(item=>list.append(el('li','',item)));return list}
function card(p){
 const article=el('article','project-card'),body=el('div','card-body'),meta=el('div','card-meta');
 meta.append(el('span','small',p.label),el('span','status',p.status));
 const button=el('button','case-button','Explorar estudo de caso ↗');button.type='button';button.setAttribute('aria-label','Explorar estudo de caso: '+p.name);button.addEventListener('click',()=>openCase(p,button));
 body.append(meta,el('h3','',p.name),el('p','',p.description),tags(p.tech.slice(0,4)),button);article.append(visual(p),body);return article;
}
function render(filter='all'){const selected=projects.filter(p=>filter==='all'||p.type===filter||p.origin===filter);grid.classList.toggle('filtered',filter!=='all');grid.replaceChildren(...selected.map(card));document.querySelector('#project-count').textContent=selected.length+' '+(selected.length===1?'projeto':'projetos');}
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));render(button.dataset.filter)}));
function section(title,body){const s=el('section','case-section');s.append(el('h3','',title),body);return s}
function bullet(items){const list=el('ul');items.forEach(item=>list.append(el('li','',item)));return list}
function openCase(p,button){
 trigger=button;const head=el('header','case-header'),title=el('h2','',p.name);title.id='case-title';head.append(el('span','status',p.status),title,el('p','',p.description));
 content.replaceChildren(head,visual(p),section('O problema',el('p','',p.problem)),section('A solução',el('p','',p.solution)),section('Minha participação',el('p','',p.role)));
 if(p.features.length)content.append(section('Funcionalidades e entregas',bullet(p.features)));
 if(p.planned?.length)content.append(section(p.id==='patinhas'?'Escopo — implementação a confirmar':'Funcionalidades planejadas',bullet(p.planned)));
 if(!p.features.length&&!p.planned?.length)content.append(section('Funcionalidades',el('p','','Detalhes a complementar.')));
 content.append(section(p.stackPlanned?'Stack planejada':'Tecnologias',p.tech.length?tags(p.tech):el('p','','A complementar.')));
 if(p.images.length){const gallery=el('div','gallery');p.images.forEach(i=>{const fig=el('figure'),img=el('img');img.src=i.src;img.alt=i.alt;img.loading='lazy';fig.append(img,el('figcaption','',i.alt));gallery.append(fig)});content.append(section('Capturas da aplicação',gallery))}
 if(p.links.length){const links=el('div','actions');p.links.forEach(l=>{const a=el('a','button',l.label+' ↗');a.href=l.url;a.target='_blank';a.rel='noopener noreferrer';links.append(a)});content.append(section('Links disponíveis',links))}
 if(p.origin==='professional')content.append(section('Privacidade',el('p','','Código proprietário, credenciais e dados internos não são disponibilizados. Capturas serão adicionadas somente com autorização.')));
 dialog.showModal();dialog.scrollTop=0;document.querySelector('#close-case').focus();
}
document.querySelector('#close-case').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>trigger?.focus());
const menu=document.querySelector('#navigation'),toggle=document.querySelector('.menu-toggle');
function closeMenu(){menu.classList.remove('open');toggle.setAttribute('aria-expanded','false')}
toggle.addEventListener('click',()=>{const open=menu.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open')){closeMenu();toggle.focus()}});
const navLinks=[...menu.querySelectorAll('a')],sections=navLinks.map(a=>document.querySelector(a.hash));
function active(){const current=window.scrollY+innerHeight>=document.documentElement.scrollHeight-4?sections.at(-1):sections.filter(s=>s.getBoundingClientRect().top<=130).at(-1)||sections[0];navLinks.forEach(a=>a.hash==='#'+current.id?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))}
let pending=false;window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(()=>{active();pending=false})}},{passive:true});active();
render();
if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.section-heading,.project-card').forEach(s=>observer.observe(s))}
if(profile.resume)document.querySelectorAll('.resume').forEach(a=>{a.href=profile.resume;a.hidden=false});
const certGrid=document.querySelector('#certificates');certificates.forEach(c=>{const a=el('article');a.append(el('h4','',c.name),el('p','',c.issuer));if(c.image){const img=el('img');img.src=c.image;img.alt='Certificado '+c.name;img.loading='lazy';a.append(img)}if(c.url){const l=el('a','button','Validar certificado ↗');l.href=c.url;a.append(l)}certGrid.append(a)});
