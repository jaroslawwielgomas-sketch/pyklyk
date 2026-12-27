/* Port of the approved Pyk Łyk prototype, isolated from homepage styles. */
(() => {
'use strict';
const mount=document.getElementById('pyk-conversation');if(!mount)return;
const root=mount.attachShadow({mode:'open'});
root.innerHTML="<style>\n:host{--ink:var(--pl-text,#2A241C);--form-accent:var(--pl-accent,#E81A41);--form-contrast:var(--pl-accent-contrast,#fff);--muted:var(--pl-muted,#7A6F5C);--line:var(--pl-border,#E1D4BC)}*{box-sizing:border-box}.demo-content{margin:0;background:var(--pl-bg,#F5EFE3);color:var(--ink);font:16px/1.5 system-ui,sans-serif}button,input{font:inherit}button,a,input{outline-offset:4px}button{cursor:pointer}header{max-width:1180px;margin:auto;display:flex;align-items:center;justify-content:space-between;padding:24px}.logo{font-size:29px;font-weight:900;letter-spacing:-2px}.logo span{color:var(--brass,#C0985B)}.demo{border:1px solid var(--line);border-radius:24px;padding:7px 13px;font-size:13px;color:var(--muted)}main{max-width:1180px;margin:auto;padding:35px 24px 70px;display:grid;grid-template-columns:0.9fr 1.1fr;gap:75px;align-items:start}.intro{position:sticky;top:30px;padding-top:35px}.eyebrow{font-size:13px;letter-spacing:2px;text-transform:uppercase;font-weight:700;color:var(--wood,#6B4E37)}h2{font-size:clamp(38px,5vw,64px);line-height:1.04;letter-spacing:-3px;margin:20px 0 25px}h2 em{font-family:Georgia,serif;font-weight:400;color:var(--brass,#C0985B)}.intro p{font-size:18px;color:var(--muted);max-width:410px}.tags{display:flex;gap:8px;flex-wrap:wrap;margin:28px 0}.tags span{font-size:14px;padding:7px 12px;border:1px solid var(--line);border-radius:22px}.art{margin-top:42px;width:210px;height:180px;position:relative}.glass{position:absolute;left:40px;top:6px;width:130px;height:75px;background:linear-gradient(160deg,var(--brass,#C0985B),var(--cream,#F5EFE3));clip-path:polygon(0 0,100% 0,53% 100%,47% 100%)}.stem{position:absolute;top:75px;left:102px;height:77px;width:4px;background:var(--form-accent)}.base{position:absolute;top:151px;left:70px;width:70px;height:4px;border-radius:20px;background:var(--form-accent)}.citrus{position:absolute;width:60px;height:60px;border-radius:50%;border:6px solid var(--brass,#C0985B);background:var(--cream,#F5EFE3);top:-6px;left:130px}.spark{position:absolute;top:80px;left:190px;font-size:30px;color:var(--brass,#C0985B)}.card{background:var(--pl-surface,#FCF8F0);border:1px solid var(--line);border-radius:26px;box-shadow:0 20px 70px rgba(107,78,55,.10);overflow:hidden}.cardhead{padding:24px 26px 20px;border-bottom:1px solid var(--line);display:flex;gap:12px;align-items:center}.avatar{width:44px;height:44px;display:grid;place-items:center;flex:none;border-radius:15px;background:var(--form-accent);color:var(--form-contrast);font-weight:900;font-size:20px}.cardhead strong{display:block}.cardhead small{font-size:13px;color:var(--muted)}.restart{margin-left:auto;background:transparent;border:0;color:var(--muted);font-size:14px;padding:8px}.progress{height:4px;background:var(--cream-2,#EFE7D6)}.progress div{height:100%;background:var(--pl-accent,#E81A41);transition:width .3s}.conversation{padding:26px}.turn{margin-bottom:20px}.fields{animation:controlsAppear .45s cubic-bezier(.16,1,.3,1) backwards}.options .option{animation:tileAppear .6s cubic-bezier(.22,.61,.36,1) backwards;animation-delay:calc(200ms + var(--tile-delay,0ms))}.reply,.success{animation:enter .3s ease}@keyframes controlsAppear{from{opacity:0}to{opacity:1}}@keyframes tileAppear{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}.bubble.typing{width:fit-content;min-width:72px;margin-top:12px}.conversation{overflow-anchor:none}.bubble{background:var(--cream-2,#EFE7D6);padding:15px 18px;border-radius:3px 18px 18px 18px;max-width:93%;margin-bottom:12px}.reply{display:flex;justify-content:flex-end;align-items:center;gap:8px;margin:14px 0 25px}.reply span{background:var(--form-accent);color:white;padding:11px 17px;border-radius:17px 3px 17px 17px;white-space:pre-line}.edit{border:0;background:transparent;color:var(--muted);font-size:13px;padding:7px}.options{display:grid;grid-template-columns:1fr 1fr;gap:10px}.option{border:1px solid var(--line);background:var(--pl-input-bg,#FFFDF8);text-align:left;border-radius:14px;padding:17px 14px;min-height:77px;color:var(--ink);transition:.15s}.option:hover{border-color:var(--brass,#C0985B);background:var(--pl-surface,#FCF8F0);transform:translateY(-2px)}.option b{display:block;font-size:24px;margin-bottom:7px;font-weight:400}.step{color:var(--muted);font-size:13px;margin:0 0 13px}.fields{display:grid;gap:14px}label{font-size:14px;font-weight:600;display:block}input{width:100%;margin-top:6px;border:1px solid var(--pl-input-border,#DAC9AC);border-radius:11px;background:var(--pl-input-bg,#FFFDF8);padding:13px;color:var(--ink);min-width:0}input:disabled{background:var(--cream-2,#EFE7D6)}label.check{font-weight:400;display:flex;gap:10px;align-items:center}input[type=checkbox]{width:18px;height:18px;margin:0;accent-color:var(--form-accent)}.primary{background:var(--form-accent);color:white;padding:14px 20px;border:0;border-radius:12px;width:100%;font-weight:650}.note{font-size:13px;color:var(--muted);margin:3px 0}.error{font-size:14px;color:#ac3333}.footer{border-top:1px solid var(--line);padding:19px 26px;color:var(--muted);font-size:14px}.footer a{color:var(--form-accent);font-weight:600}.success{text-align:center;background:var(--cream-2,#EFE7D6);border-radius:18px;padding:28px 18px}.success .tick{font-size:35px;color:var(--form-accent)}.success h2{font-size:24px}.summary{text-align:left;font-size:15px;white-space:pre-line;border-top:1px solid var(--line);padding-top:16px}.typing{display:flex;gap:5px;padding:16px}.typing i{width:7px;height:7px;background:var(--pl-muted,#7A6F5C);border-radius:50%;animation:pulse .6s infinite alternate}.typing i:nth-child(2){animation-delay:.15s}.typing i:nth-child(3){animation-delay:.3s}@keyframes pulse{to{opacity:.25;transform:translateY(-3px)}}@keyframes enter{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important;scroll-behavior:auto!important}}@media(max-width:760px){header{padding:18px 20px}.logo{font-size:26px}main{display:block;padding:8px 16px 35px}.intro{position:static;padding:10px 6px 15px}.eyebrow{font-size:12px}h2{font-size:40px;letter-spacing:-1.6px;margin:12px 0 15px}.intro p{font-size:16px;margin:10px 0}.art,.tags{display:none}.cardhead{padding:18px}.conversation{padding:20px 16px}.footer{padding:17px}.card{border-radius:20px}.option{padding:14px 12px}.demo{font-size:12px}} \n[hidden]{display:none!important}.writing::after{content:\"\";display:inline-block;width:2px;height:1em;background:var(--form-accent);margin-left:3px;vertical-align:-2px;animation:pulse .5s infinite alternate}\nheader{max-width:none;padding:22px clamp(16px,4vw,70px)}\nmain{max-width:none;display:block;padding:12px clamp(16px,4vw,70px) 65px}\n.intro{position:static;text-align:center;padding:20px 10px 32px}\nh2{font-size:clamp(32px,3.8vw,54px);line-height:1.15;letter-spacing:-1.6px;margin:12px auto 16px}.intro p{max-width:none;margin:0 auto}\n.card{width:100%}.cardhead{padding:24px clamp(18px,3vw,44px)}.conversation{padding:30px clamp(18px,3vw,44px)}\n.options{grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.options.guests{grid-template-columns:repeat(5,minmax(0,1fr))}\n.option{text-align:center;position:relative;min-height:110px;padding:22px 16px}.option b{font-size:29px}.option.selected{background:var(--form-accent);border-color:var(--form-accent);color:white}.option.selected::after{content:'✓';position:absolute;right:9px;top:7px;display:grid;place-items:center;background:var(--form-contrast);color:var(--form-accent);border-radius:50%;width:23px;height:23px;font-size:15px;font-weight:800}.option[aria-pressed=false]{background:var(--pl-input-bg,#FFFDF8)}.option:disabled{cursor:default}.option:disabled:hover{transform:none}\n.bubble{width:fit-content;max-width:95%}.fields{max-width:600px;padding:24px;border:1px solid var(--line);border-radius:16px;background:var(--pl-surface,#FCF8F0)}.fields input{background:var(--pl-input-bg,#FFFDF8)}.reply{justify-content:flex-start}.reply span{background:var(--cream-2,#EFE7D6);color:var(--ink)}.footer{text-align:center}.summary-bubble{border-left:3px solid var(--brass,#C0985B);max-width:100%;font-weight:550}\n@media(max-width:760px){header{padding:18px 16px}main{padding:0 12px 30px}.intro{padding:16px 5px 25px}h2{font-size:34px}.options,.options.guests{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.option{min-height:90px;padding:18px 10px}.conversation{padding:22px 14px}.cardhead{padding:17px 14px}.fields{max-width:none;padding:17px}.demo{max-width:145px;text-align:center}.footer{padding:17px 14px}}\n\n:host{display:block;width:100%;scroll-margin-top:100px}.demo-content{padding-top:24px}.honeypot{position:absolute;left:-10000px;top:auto}button:disabled{cursor:wait}.fields{width:100%;box-sizing:border-box}.option span{overflow-wrap:anywhere}\n\n.bubble{scroll-margin-top:100px}@media(max-width:760px){.options.guests .option{min-height:54px;padding:12px 8px}.options.guests{gap:8px}}\n\n/* Reveal the first choices gently in order after the typed question. */\n.initial-options .option{border-color:var(--pl-input-border,#DAC9AC);border-width:2px;animation:choiceReveal .75s cubic-bezier(.22,.61,.36,1) both!important;animation-delay:calc(180ms + var(--tile-delay,0ms))!important}\n.option:active{transform:scale(.97)}\n@keyframes choiceReveal{from{opacity:0;visibility:hidden;transform:translateY(12px)}to{opacity:1;visibility:visible;transform:translateY(0)}}\n@media(prefers-reduced-motion:reduce){.initial-options .option{animation:none!important}}\n\n/* Keep the invitation in its original slot without moving the form on selection. */\n.intro .start-cue{position:relative;display:flex;align-items:center;justify-content:center;gap:8px;width:fit-content;max-width:100%;margin:24px auto 0;padding:14px 20px;border-radius:28px;background:var(--form-accent);color:var(--form-contrast);font-size:15px;font-weight:650;line-height:1.4;visibility:hidden;box-shadow:0 8px 20px rgba(232,26,65,.1)}\n.start-cue::after{content:'';position:absolute;bottom:-6px;left:calc(50% - 7px);width:14px;height:14px;background:var(--form-accent);transform:rotate(45deg)}\n.start-cue.is-ready{visibility:visible;animation:cueFloat 3s ease-in-out infinite}\n@keyframes cueFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}\n@media(max-width:760px){.intro .start-cue{font-size:14px;padding:13px 15px}}\n@media(prefers-reduced-motion:reduce){.start-cue.is-ready{animation:none!important}}\n\n:host{display:block;--pl-bg:var(--paper);--pl-surface:#fffdf9;--pl-text:#30261e;--pl-accent:#cf123a;--pl-muted:#675949;--pl-border:#e1d5c2;--cream-2:#f4ede0}\n.demo-content{padding:0;font:1.0625rem/1.5 Nunito,Arial,sans-serif}\n.demo-content main{width:min(1216px,100% - var(--gutter)*2);margin:auto;padding:clamp(48px,4.6vw,78px) 0}\n.intro{padding:0 0 32px}.intro h2{color:#30261e;font:400 clamp(2.4rem,4vw,3.8rem)/1.07 DM,Georgia,serif;letter-spacing:-.036em;text-wrap:balance;margin:0 0 22px}\n.intro h2 em{color:#8b5636}.intro .start-cue{font-size:.94rem;padding:11px 20px;font-weight:700}\n.card{box-shadow:0 15px 44px #6746280c;border-radius:22px}\n.conversation .option{font-size:1.02rem;font-weight:700}\n.footer{line-height:1.5;font-size:.96rem}\n.footer a{display:inline-block;color:var(--wood);text-underline-offset:.2em;line-height:1.55}.footer a:focus-visible{outline:2px solid #995217;outline-offset:3px}@media(max-width:760px){.footer a{display:table;margin:2px auto -6px;padding:10px 6px;min-height:44px}}\n.choices button:focus-visible,button:focus-visible,.fields input:focus-visible{outline:2px solid #995217;outline-offset:3px}\n.fields .primary,.success .primary{border-radius:36px;font-weight:700;min-height:48px}\n.fields input{font-size:1rem}\n.summary-bubble{overflow-wrap:anywhere}\n.bubble,.reply{overflow-wrap:anywhere}\n.success h2{font:400 2.2rem/1.08 DM,Georgia,serif;letter-spacing:-.02em}\n.success p{color:#625140}\n.success .summary{white-space:pre-line}\n.note{line-height:1.5}.note a{color:#754425;text-underline-offset:.2em}.fields .note{font-size:.9rem}\n@media(min-width:761px){.initial-options .option{min-height:98px;padding:14px 8px}.conversation{padding:28px 34px}}\n@media(max-width:760px){.intro h2{font-size:clamp(2.1rem,8vw,2.7rem);margin-bottom:20px}.intro .start-cue{font-size:.9rem}.card{border-radius:18px}.conversation .option{font-size:.96rem}.conversation{padding:18px 14px}.conversation .bubble{font-size:1rem}.demo-content main{width:min(94%,570px);padding:44px 0}.footer{font-size:.9rem}.fields input{min-width:0}}\n</style><div class=\"demo-content\"><main><section class=\"intro\"><h2>Zaplanujmy bar na <em>Twoją imprezę</em></h2><p class=\"start-cue is-ready\" aria-hidden=\"false\"><span aria-hidden=\"true\">↓</span> Wybierz odpowiedź, aby zacząć</p></section><section class=\"card\" aria-label=\"Formularz rozmowy\"><div class=\"progress\"><div id=\"bar\"></div></div><div class=\"conversation\" id=\"chat\" aria-live=\"polite\"></div><div class=\"footer\">Chcesz od razu poznać cenę na wesele? <a href=\"/kalkulator/\" target=\"_blank\" rel=\"noopener noreferrer\">Przejdź do kalkulatora</a></div></section></main></div>";

window.PykAttribution?.decorate(root);
const chat=root.getElementById('chat'),bar=root.getElementById('bar'),startCue=root.querySelector('.start-cue');
const footer=root.querySelector('.footer'), calculator=footer.innerHTML;
const inquiry=document.querySelector('form.enquiry');
const manuallyEdited=new Set();
inquiry.addEventListener('input',e=>manuallyEdited.add(e.target.name));
function adjustShortcut(){
 const event=answers[0]?.display;
 if(!event||event==='Wesele'){footer.innerHTML=calculator;return}
 if(answers[2]&&!answers[2].date){footer.textContent='Dokładną datę możemy ustalić podczas rozmowy.';return}
 const a=node('a','','Przejdź do formularza');
 a.href='#kontakt';
 a.addEventListener('click',()=>{
  const values={typ:event==='Urodziny / 18-stka'?'Urodziny lub osiemnastka':event,termin:answers[2]?.date||'',miejscowosc:answers[2]?.city||''};
  for(const [key,value] of Object.entries(values)){
   if(!manuallyEdited.has(key))inquiry.elements[key].value=value;
  }
  inquiry.dispatchEvent(new Event('input'));
 });
 footer.replaceChildren('Wolisz zapytać o ofertę e-mailem? ',a);
}
function showStartCue(visible){startCue.classList.toggle('is-ready',visible);startCue.setAttribute('aria-hidden',String(!visible))}
let answers=[],stage=0,busy=false,sending=false,sent=false,engaged=false,timer,typingTimer,turns=[];
root.addEventListener('click',()=>{engaged=true},{capture:true});root.addEventListener('submit',()=>{engaged=true},{capture:true});
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const questions=['Cześć! 🍸 Na jaką imprezę szukasz drink baru?','Na ile osób planujecie imprezę?','Kiedy i gdzie będziecie świętować?','Zostaw numer telefonu — pomożemy dobrać ofertę podczas rozmowy.'];
const choices=[[['💍','Wesele'],['🥂','Impreza firmowa'],['🎉','Urodziny / 18-stka'],['✨','Inna impreza']],[['','Do 50'],['','51–75'],['','76–100'],['','101–125'],['','126–150'],['','151–175'],['','176–200'],['','Ponad 200'],['','Jeszcze nie wiem']]];
function node(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}
function focusLatest(element){
 if(!engaged||!element)return;
 // A tall grid must not scroll the question out of view when it is revealed.
 const controls=element.matches('.options,.fields');
 const target=controls?(element.previousElementSibling||element):element;
 const mobileControls=controls&&matchMedia('(max-width:760px)').matches;
 target.scrollIntoView({behavior:reduced()?'auto':'smooth',block:mobileControls?'start':target.classList.contains('typing')?'center':'nearest'});
}
function question(i){return i===1&&answers[0]?.display==='Wesele'?'Piękna okazja! 💍 Na ile osób planujecie wesele?':questions[i]}
function clearTimers(){clearTimeout(timer);clearTimeout(typingTimer)}
function editAnswer(i){if(sending||sent)return;clearTimers();busy=false;answers.length=i;adjustShortcut();stage=i;turns.splice(i).forEach(t=>t.remove());chat.querySelector('.success')?.remove();appendQuestion(i,false)}
function next(value){
 if(busy||sending||sent)return;showStartCue(false);busy=true;const i=stage,active=turns[i];answers[i]=value;answers.length=i+1;adjustShortcut();
 const opts=active.querySelector('.options');if(opts){opts.querySelectorAll('button').forEach(b=>{const selected=b.dataset.value===value.display;b.classList.toggle('selected',selected);b.setAttribute('aria-pressed',String(selected))})}else active.querySelector('.fields')?.remove();
 if(!opts){const r=node('div','reply'),edit=node('button','edit','Zmień');edit.setAttribute('aria-label','Zmień odpowiedź: '+question(i));edit.onclick=()=>editAnswer(i);r.append(edit,node('span','',value.display));active.append(r);focusLatest(r);}
 stage++;bar.style.width=(stage/4*100)+'%';
 if(stage===4){timer=setTimeout(()=>{busy=false;finish()},reduced()?0:450);return}
 timer=setTimeout(()=>appendQuestion(stage,true),reduced()?0:250);
}
function responseMessages(i){
 if(i===1)return [answers[0].display==='Wesele'?'Szykuje się wyjątkowy dzień! 💍':'Brzmi jak okazja do wspólnego świętowania! 🥂'];
 if(i===2)return [answers[1].display==='Jeszcze nie wiem'?'Nie szkodzi, liczbę gości ustalimy później.':'Dopasujemy bar do Waszej liczby gości!'];
 if(i===3)return ['Mamy już najważniejsze informacje!', 'Wasza impreza: '+answers[0].display.toLowerCase()+'. Liczba gości: '+answers[1].display+'. '+answers[2].display+'. Porozmawiajmy o ofercie dopasowanej do Waszych planów.'];
 return [];
}
function choose(i,value){
 if(busy||sending||sent)return;
 if(i<stage){clearTimers();answers.length=i;stage=i;turns.splice(i+1).forEach(t=>t.remove());chat.querySelector('.success')?.remove()}
 next(value);
}
function appendQuestion(i,withDots){
 busy=true;const active=node('div','turn');active.dataset.step=i;turns[i]=active;chat.append(active);
 const messages=[...responseMessages(i),question(i)];let n=0;
 function writeNext(){
  const message=node('div','bubble');if(i===3&&n===1)message.classList.add('summary-bubble');active.append(message);
  const begin=()=>{
   const full=messages[n],letters=Array.from(full);message.replaceChildren();message.classList.remove('typing');message.classList.add('writing');message.removeAttribute('aria-label');
   const visible=node('span');visible.setAttribute('aria-hidden','true');message.append(visible);let count=0;
   const type=()=>{count++;visible.textContent=letters.slice(0,count).join('');if(count<letters.length&&!reduced()){typingTimer=setTimeout(type,/[,.!?]/.test(letters[count-1])?85:19)}else{message.classList.remove('writing');message.textContent=full;n++;if(n<messages.length){timer=setTimeout(writeNext,reduced()?0:280)}else{busy=false;addControls(active,i);focusLatest(active.lastElementChild)}}};
   if(reduced())count=letters.length-1;type();
  };
  if(withDots&&!reduced()&&n===0){message.classList.add('typing');message.setAttribute('aria-label','Pyk Łyk pisze');for(let j=0;j<3;j++)message.append(node('i'));focusLatest(message);timer=setTimeout(begin,800)}else begin();
 }
 writeNext();
}
function addControls(active,i){
 if(i===0)chat.style.minHeight='';
 if(i<2){const opts=node('div',i===1?'options guests':'options initial-options');choices[i].forEach(([icon,text],index)=>{const b=node('button','option');b.style.setProperty('--tile-delay',(index*(i===0?300:120))+'ms');if(icon)b.append(node('b','',icon));b.append(node('span','',text));b.dataset.value=text;b.setAttribute('aria-pressed','false');b.onclick=()=>{opts.classList.remove('invite');choose(i,{display:text})};opts.append(b)});active.append(opts);
 return}
 const f=node('form','fields');f.autocomplete='on';
 if(i===2){
 f.innerHTML='<label>Data imprezy<input type="date" name="date" required></label><label class="check"><input type="checkbox" name="unknown">Nie znam jeszcze terminu</label><label>Miejscowość<input name="city" placeholder="np. Warszawa" maxlength="100" required autocomplete="address-level2"></label><button class="primary">Dalej</button>';
 f.elements.city.placeholder='np. '+mount.dataset.city;const d=f.elements.date,today=new Date();d.min=[today.getFullYear(),String(today.getMonth()+1).padStart(2,'0'),String(today.getDate()).padStart(2,'0')].join('-');
 f.elements.unknown.onchange=()=>{d.disabled=f.elements.unknown.checked;d.required=!d.disabled};
 f.onsubmit=e=>{e.preventDefault();const city=f.elements.city.value.trim();if(!city){f.elements.city.setCustomValidity('Podaj miejscowość.');f.elements.city.reportValidity();return}const date=f.elements.unknown.checked?'Termin do ustalenia':d.value.split('-').reverse().join('.');next({display:date+' · '+city,date:f.elements.unknown.checked?'':d.value,city})};f.elements.city.oninput=()=>f.elements.city.setCustomValidity('');
 }else{
 f.innerHTML='<label for="pyk-contact-phone">Twój numer telefonu<input id="pyk-contact-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="np. 500 600 700" required></label><input class="honeypot" name="website" type="text" autocomplete="off" tabindex="-1" aria-hidden="true"><p class="note">Oddzwonimy w ciągu 24 godzin. Klikając „Poproś o kontakt”, prosisz Pyk Łyk o telefon w sprawie oferty. <a href="/polityka-prywatnosci.html" target="_blank" rel="noopener">Polityka prywatności</a>.</p><p class="error" role="alert" hidden></p><button class="primary">Poproś o kontakt</button>';
 f.onsubmit=e=>{e.preventDefault();const raw=f.elements.phone.value.trim(),digits=raw.replace(/\D/g,'');if(!/^[+\d\s()-]+$/.test(raw)||digits.length<9||digits.length>15){const err=f.querySelector('.error');err.hidden=false;err.textContent='Wpisz numer zawierający od 9 do 15 cyfr.';return}sendContact(f,raw)};
 }
 active.append(f);
 if(i===3){f.elements.phone.setAttribute("aria-label","Twój numer telefonu");window.PykAnalytics?.track("phone_prompt_view","conversation");}
}
function finish(){const s=node('div','success');s.append(node('div','tick','✓'),node('h2','','Dziękujemy za wiadomość!'),node('p','','Otrzymaliśmy prośbę o kontakt. Oddzwonimy w ciągu 24 godzin, żeby omówić Waszą imprezę.'),node('div','summary',answers.map(a=>a.display).join('\n')));const b=node('button','primary','Zaplanuj inną imprezę');b.style.marginTop='20px';b.onclick=reset;s.append(b);chat.append(s);window.PykConfirmation?.inline(s);focusLatest(s)}
function reset(){if(sending)return;sent=false;showStartCue(true);clearTimers();answers=[];stage=0;busy=false;turns=[];adjustShortcut();chat.replaceChildren();bar.style.width='0%';appendQuestion(0,true)}
 // Reserve visible space so the chat can be observed before any typing begins.
 chat.style.minHeight=matchMedia('(max-width:760px)').matches?'420px':'240px';
 if(typeof IntersectionObserver!=='undefined'){
  const startObserver=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){
    startObserver.disconnect();
    reset();
   }
  },{threshold:0.2,rootMargin:'0px 0px -60px 0px'});
  startObserver.observe(chat);
 }else reset();


async function sendContact(form,phone){
 if(busy||sending||sent||form.elements.website.value||!form.reportValidity())return;
 sending=true;const controls=root.querySelectorAll('button,input');const previousDisabled=Array.from(controls,e=>e.disabled);controls.forEach(e=>e.disabled=true);
 const button=form.querySelector('button.primary'),error=form.querySelector('.error');error.hidden=true;button.textContent='Wysyłamy…';
 const controller=new AbortController(),timeout=setTimeout(()=>controller.abort(),20000);
 try{
  const cfg=window.PYKLYK.config;
  if(cfg.form.mode!=='web3forms'||!cfg.form.accessKey)throw Error('Brak konfiguracji');
  const response=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},signal:controller.signal,body:JSON.stringify({
   access_key:cfg.form.accessKey,subject:'Pyk Łyk – prośba o telefon ze strony',from_name:'Formularz rozmowy Pyk Łyk',
   telefon:phone,typ:answers[0].display,goscie:answers[1].display,termin:answers[2].date||'Termin do ustalenia',miejscowosc:answers[2].city,
   message:'Prośba o kontakt telefoniczny w sprawie oferty.\nTelefon: '+phone+'\n'+answers.map(a=>a.display).join('\n'),
   source:'rozmowa-pyklyk',pageUrl:window.PykAttribution?.leadUrl() || window.location.href.split(/[?#]/)[0],zgoda:'Klient poprosił o kontakt telefoniczny w sprawie oferty; link do polityki prywatności przy przycisku.'
  })});
  const result=await response.json();if(!response.ok||result.success!==true)throw Error('Niepotwierdzona wysyłka');
  sending=false;next({display:phone});sent=true;
  window.PykAnalytics?.track("generate_lead","conversation");
  window.PykAnalytics?.track("phone_submit","conversation");
 }catch(e){
  error.hidden=false;error.textContent='Nie udało się potwierdzić wysyłki. Spróbuj ponownie albo zadzwoń: 513 595 540.';
  controls.forEach((element,index)=>element.disabled=previousDisabled[index]);button.textContent='Poproś o kontakt';
 }finally{clearTimeout(timeout);sending=false}
}

})();
