const $=s=>document.querySelector(s), modal=$('dialog')
let state={}
try{state=JSON.parse(localStorage.lola||'{}')}catch{}
let {lang='ru',dark=false,cart={},liked=[]}=state,cat=0,sort=0
const save=()=>{try{localStorage.lola=JSON.stringify({lang,dark,cart,liked})}catch{}}
const t=(ru,uz)=>lang==='ru'?ru:uz
const cats=()=>t(['Все','Одежда','Косметика','Цветы'],['Barchasi','Kiyimlar','Kosmetika','Gullar'])
const money=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ')+t(' сум',' so‘m')
const item=id=>products.find(p=>p.id==id)
const paths={moon:'M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z',sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',heart:'M12 21 3.8 13C-2 6 6 0 12 6.5 18 0 26 6 20.2 13Z',bag:'M4 7h16l1 14H3L4 7ZM8 9V6a4 4 0 1 1 8 0v3',sort:'M3 5h18M6 12h12M9 19h6',close:'M5 5l14 14m0-14L5 19',plus:'M4 12h16M12 4v16',trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7'}
const svg=(key,n=23,fill=false)=>'<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="'+(fill?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[key]+'"/></svg>'
const btn=(fn,name,html=name,cls='')=>`<button type="button" class="${cls}" aria-label="${name}" onclick="${fn}">${html}</button>`
const basket=()=>t('Корзина','Savat'),fav=()=>t('Избранное','Sevimlilar'),catalog=()=>t('Каталог','Katalog')
const setLang=l=>{lang=l;render()}
const go=n=>{cat=n;render();$('#catalog').scrollIntoView()}
function render(){
 document.documentElement.lang=lang
 document.documentElement.classList.toggle('dark',dark)
 document.title=shop+' — '+cats().slice(1).join(', ')
 $('.logo span').textContent=shop
 $('nav').innerHTML=[catalog(),...cats().slice(1)].map((s,i)=>btn('go('+i+')',s)).join('')
 let count=Object.values(cart).reduce((a,b)=>a+b,0)
 $('#actions').innerHTML='<div class="langs">'+['ru','uz'].map(l=>btn("setLang('"+l+"')",l.toUpperCase(),l.toUpperCase(),lang===l?'on':'')).join('<b>/</b>')+'</div>'+
 btn('dark=!dark;render()',t('Сменить тему','Mavzuni o‘zgartirish'),svg(dark?'sun':'moon'),'icon')+
 btn('go(-1)',fav(),svg('heart',23,cat===-1),'icon')+
 btn('bag()',basket()+' '+count,svg('bag',24)+'<span class="count">'+count+'</span>','icon')
 $('#intro').innerHTML='<h1>'+t('Красота<br><i>в деталях</i>','Go‘zallik<br><i>tafsilotlarda</i>')+'</h1><p>'+t('Одежда, косметика и цветы','Kiyimlar, kosmetika va gullar')+'</p>'+btn('go(0)',t('Смотреть каталог','Katalogni ko‘rish'),undefined,'primary')
 const options=t(['По умолчанию','Сначала дешевле','Сначала дороже'],['Odatiy tartib','Avval arzonlari','Avval qimmatlari'])
 $('#bar').innerHTML='<h2>'+(cat<0?fav():catalog())+'</h2><div class="chips">'+cats().map((s,i)=>btn('cat='+i+';render()',s,s,'chip '+(cat===i?'active':''))).join('')+'</div><div class="sort">'+svg('sort',19)+(sort?options[sort]:t('Сортировка','Saralash'))+'<select aria-label="'+t('Сортировка','Saralash')+'" onchange="sort=this.selectedIndex;render()">'+options.map((s,i)=>'<option '+(sort===i?'selected':'')+'>'+s+'</option>').join('')+'</select></div>'
 let list=products.filter(p=>cat<0?liked.includes(p.id):!cat||p.cat===cat)
 if(sort)list.sort((a,b)=>(a.price-b.price)*(sort===1?1:-1))
 $('#grid').innerHTML=list.map(p=>{
 const id=p.id,n=p[lang],yes=liked.includes(id),open='detail('+id+')'
 return '<article>'+btn(open,n,'<img alt="" src="'+p.img+'">','photo')+
 btn('like('+id+')',(yes?t('Убрать из избранного','Sevimlilardan olib tashlash'):fav())+' '+n,svg('heart',20,yes),'icon fav '+(yes?'liked':''))+
 '<div class="row info"><div>'+btn(open,n)+'<div class="price">'+money(p.price)+'</div></div>'+btn(p.cat===1?open:'add('+id+')',t('В корзину','Savatga')+' '+n,svg('plus',18),'icon add')+'</div></article>'
 }).join('')||'<p class="empty">'+t('Здесь появятся товары, отмеченные сердечком','Yurakcha bilan belgilangan mahsulotlar shu yerda ko‘rinadi')+'</p>'
 $('footer').innerHTML='© '+shop+btn('window.scrollTo(0,0)',t('Наверх','Yuqoriga'))
 save()
}
function like(id){liked=liked.includes(id)?liked.filter(i=>i!==id):[...liked,id];render()}
function show(title,html){
 modal.innerHTML='<div class="row"><h2 id="heading">'+title+'</h2>'+btn('modal.close()',t('Закрыть','Yopish'),svg('close'),'icon')+'</div>'+html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
modal.onclick=e=>{if(e.target===modal&&e.clientX<modal.getBoundingClientRect().left||e.target===modal&&e.clientX>modal.getBoundingClientRect().right)modal.close()}
function detail(id,size='M'){
 const p=item(id),sizes=p.cat===1
 show(p[lang],'<img class="large" src="'+p.img+'" alt=""><div class="price">'+money(p.price)+'</div>'+
 (sizes?'<p>'+t('Размер','O‘lcham')+'</p><div class="chips">'+['XS','S','M','L','XL'].map(s=>btn("detail("+id+",'"+s+"')",s,s,'chip '+(s===size?'active':''))).join(' ')+'</div>':'')+
 btn("add("+id+",'"+(sizes?size:'')+"')",t('Добавить в корзину','Savatga qo‘shish'),undefined,'primary'))
}
function add(id,size=''){change(id+'-'+size,1)}
function change(k,d){cart[k]=(cart[k]||0)+d;if(cart[k]<=0)delete cart[k];render();bag()}
function rows(){return Object.entries(cart).map(([k,q])=>{let [id,s]=k.split('-'),p=item(id);return {k,q,p,n:p[lang]+(s?' ('+s+')':''),sum:p.price*q}})}
const total=()=>t('Итого','Jami')+'  '+money(rows().reduce((a,r)=>a+r.sum,0))
const checkout=()=>t('Оформить заказ','Buyurtma berish')
function bag(){
 let lines=rows()
 if(!lines.length)return show(basket(),'<p>'+t('Корзина пока пуста','Savat hozircha bo‘sh')+'</p>'+btn('modal.close();go(0)',catalog(),undefined,'primary'))
 show(basket(),lines.map(({k,q,p,n,sum})=>{
 const inc=d=>"change('"+k+"',"+d+")"
 return '<div class="row"><img alt="" src="'+p.img+'"><div class="line">'+n+'<br><b>'+money(sum)+'</b><div class="step">'+btn(inc(-1),t('Уменьшить','Kamaytirish'),'−')+q+btn(inc(1),t('Увеличить','Ko‘paytirish'),'+')+'</div></div>'+btn(inc(-q),t('Удалить','O‘chirish'),svg('trash',19),'icon')+'</div>'
 }).join('')+'<hr><p><b>'+total()+'</b></p>'+btn('formOrder()',checkout(),undefined,'primary')+'<p>'+btn('modal.close()',t('Продолжить покупки','Xaridni davom ettirish'))+'</p>')
}
function formOrder(){
 const name=t('Имя','Ism'),tel=t('Телефон','Telefon')
 show(checkout(),'<form novalidate><label>'+name+'<input autocomplete="name" maxlength="60" required></label><label>'+tel+'<input type="tel" autocomplete="tel" maxlength="24" placeholder="+998 90 123 45 67" required></label><small role="alert"></small><p>'+total()+'</p><button class="primary">'+t('Проверить заказ','Buyurtmani tekshirish')+'</button></form><section id="draft"></section><p>'+btn('bag()',basket())+'</p>')
 const form=$('form')
 form.oninput=()=>{$('#draft').replaceChildren();$('small').textContent=''}
 form.onsubmit=e=>{
 e.preventDefault()
 let [a,b]=form.querySelectorAll('input'),who=a.value.trim(),phone=b.value.trim()
 if(!/\p{L}/u.test(who)||!/^\+?\d{9,15}$/.test(phone.replace(/[ ()-]/g,''))){
 $('small').textContent=t('Укажите имя и телефон из 9–15 цифр','Ism va 9–15 raqamli telefon raqamini kiriting');return}
 let message=[t('Заказ','Buyurtma')+' · '+shop,...rows().map(r=>r.n+' × '+r.q+' — '+money(r.sum)),total(),name+': '+who,tel+': '+phone].join('\n')
 let url='https://t.me/'+(telegram?telegram+'?text=':'share/url?url='+encodeURIComponent(location.protocol.startsWith('http')?location.origin+location.pathname:'https://t.me')+'&text=')+encodeURIComponent(message)
 $('#draft').innerHTML='<pre></pre><small>'+(telegram?t('Нажмите «Отправить» в чате магазина.','Do‘kon chatida «Yuborish» tugmasini bosing.'):t('Демо. Выберите получателя в Telegram и подтвердите отправку.','Demo. Telegramda qabul qiluvchini tanlang va yuborishni tasdiqlang.'))+'</small><a class="primary" target="_blank" rel="noopener noreferrer">'+t('Открыть Telegram','Telegramni ochish')+'</a>'
 $('pre').textContent=message
 $('#draft a').href=url
 modal.scrollTop=modal.scrollHeight
 }
}
for(const k in cart)if(!item(k.split('-')[0]))delete cart[k]
render()
