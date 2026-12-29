const introOffer = document.querySelector('#intro-offer').textContent;
const cookingTip = document.querySelector('#cooking-tip').textContent;
const sousChef = ['Sous Chef Services','From small dinner parties to large banquets, I work alongside your chef on-site. I can prep ingredients, run a station, and plate each course for service.'];
const offerings = {
 tech: {
 title:'Home Tech Help', intro:'$40 per hour for personal devices and home networks. I can handle the setup or walk you through it step by step.',
 items:[
 ['Wi-Fi & Home Networks','Set up a router, connect a Wi-Fi extender, place mesh units, or figure out why one room always drops the connection.'],
 ['Smart Home Setup','Pair compatible speakers, lights, plugs, and hubs. Connect them to your phone and set up everyday routines.'],
 ['Computer Help','Set up a laptop or desktop, connect a printer, install software, and troubleshoot everyday glitches.'],
 ['Phones, Tablets & TVs','Connect devices, adjust settings, and get your apps and streaming services working together.']
 ],tail:'I focus on everyday home setups. Business IT, managed networks, and electrical wiring are outside my scope.', button:'Request Tech Help'},
 organizing:{title:'Organizing',intro:'Tell me which space is making your day harder. We can start there and work at your pace.',items:[
 ['Closets & Cupboards','Sort what you want to keep, group things you use together, and give everyday items a spot you can reach.'],
 ['Kitchens & Pantries','Make room to cook and see what you have before your next grocery run.'],
 ['Desks & Home Offices','Sort supplies, untangle the cable pile, and set up a workspace you can reset at the end of the day.']
 ],tail:'For a quote, tell me about the space and what you’d like to change.',button:'Ask About Organizing'},
 culinary:{title:'Cooking & Baking',intro:'From a fridge full of ready-to-heat dinners to a multi-course meal at home, I’ll plan around your tastes and dietary needs.',items:[
 ['Meal Prep · From $120/week','We’ll plan your menu together. I’ll handle the shopping, prep, and cooking.'],
 ['Private Chef · From $200','A dinner cooked in your kitchen for you and your guests. Tell me the occasion and how many people you’re feeding.'],
 sousChef,
 ['Cooking & Baking Lessons',cookingTip+' Private lessons start at $40/hour, plus prep, cleanup, and ingredients. '+introOffer]
 ],button:'Ask About Cooking',other:sousChef[0]},
 events:{title:'Event Help',intro:'Need someone to run the food side of a party, welcome your guests, or help with the details? Pick the parts you’d like to hand off.',items:[
 ['Food & Catering','Menu planning, cooking, setup, and keeping the food table stocked. Small-event catering starts at $25 per person for groups of up to 20.'],
 sousChef,
 ['Guest Check-In','I can greet guests, manage the check-in list, hand out name tags, and help people find their way.'],
 ['Serving & Bartending','I can serve food, tend bar, and coordinate the floor. I’ve worked as a general manager, shift lead, and banquet captain.'],
 ['Setup & Cleanup','Set tables, arrange refreshments, tidy as the event unfolds, and help pack up afterward.']
 ],tail:'For a quote, include the date, location, guest count, and the hours you need covered.',button:'Ask About an Event',other:sousChef[0]},
 courses:{title:'Classes',intro:introOffer+' Group classes run 60, 90, or 120 minutes for up to six students.',items:[
 ['Coding & Games','Start with Scratch (ages 8–10), try Roblox (10–14), or explore Python (11+), web development (12+), and VR game design (12–15).'],
 ['Science & Making','Little Chefs (5+), Curiosity Club science (6+), digital entrepreneurship (9+), and Raspberry Pi projects (11+).'],
 ['Cooking & Baking',cookingTip+' Ingredients are priced separately.'],
 ['Private Tutoring & Cooking Lessons','One-on-one instruction starts at $40/hour. I’ll quote any prep time, cleanup, and supplies before you book.']
 ],tail:'Let me know what you’d like to learn and how much experience you have.',button:'Ask About a Class'}
};
const find=s=>document.querySelector(s);
const dialog=find('dialog'), info=find('#info'), inquiry=find('#inquiry'), service=find('#service'), note=find('#note');
function showForm(form){
 inquiry.hidden=!form;
 info.hidden=form;
 dialog.setAttribute('aria-labelledby',form?'form-title':'dialog-title');
 if(!dialog.open)dialog.showModal();
 else find('.close').focus();
 dialog.scrollTop=0;
}
function details(key){
 const item=offerings[key];
 info.innerHTML='<h2 id="dialog-title">'+item.title+'</h2><p class="lead">'+item.intro+'</p>'+item.items.map(([label,body])=>'<section><h3>'+label+'</h3><p>'+body+'</p></section>').join('')+(item.tail?'<p class="tail">'+item.tail+'</p>':'')+'<div class="buttons"><button class="btn" data-inquiry="'+item.title+'">'+item.button+'</button>'+(item.other?'<button class="under" data-inquiry="'+item.other+'">Ask About Sous Chef Services</button>':'')+'</div>';
 if (key==='courses' || key==='culinary') {
   const button=document.createElement('button');
   button.className='btn';
   button.textContent='Calculate Group Pricing';
   button.dataset.plan=key==='culinary'?'Cooking & Baking':'';
   const actions=info.querySelector('.buttons');
   if (key==='courses') {
     actions.firstElementChild.className='under';
     actions.prepend(button);
     const introButton=find('.private-intro button').cloneNode(true);
     introButton.className='under';
     actions.append(introButton);
   } else {
     button.className='under';
     info.querySelector('section:last-of-type').append(button);
   }
 }
 showForm(false);
}
function updateCost(){
 const selected=service.value==='Classes'&&quoteRequested;
 find('#request-summary').hidden=!selected;
 find('#request-summary p').textContent=selected ? summary() : '';
 const isIntro=service.value==='Private Intro';
 note.placeholder=service.value===sousChef[0]?'Tell me the date, venue, guest count, hours, and what your kitchen team needs help with.':isIntro?'What would you like to try? Include your neighborhood and preferred dates.':service.value==='Classes'?'Tell me about your group, what you’d like to learn, and preferred dates.':'What’s going on? Include your neighborhood and preferred dates.';
 find('#cost').textContent=isIntro?introOffer+' Materials and ingredients are extra.':service.value==='Home Tech Help'?'My rate for home tech help is $40 per hour. Please leave out passwords and access codes.':'';
}
document.querySelectorAll('[data-service]').forEach(b=>{
 b.setAttribute('aria-haspopup','dialog');
 b.addEventListener('click',()=>details(b.dataset.service));
});
document.addEventListener('click',e=>{
 const trigger=e.target.closest('[data-inquiry]');
 if(!trigger)return;
 quoteRequested=trigger.id==='request-group';
 if(trigger.dataset.inquiry) service.value=trigger.dataset.inquiry;
 else if(!note.value) service.selectedIndex=0;
 find('#copy').textContent='Copy Email Address';
 updateCost();
 showForm(true);
});
service.onchange=updateCost;
find('form').onsubmit=event=>{
 event.preventDefault();
 const topic=service.value;
 const classText=topic==='Private Intro'?'I’d like to request the $20 private 45-minute intro for one new student.\n\n':topic==='Classes'&&quoteRequested?'I’d like to request this class.\n'+summary()+'\n\n':'';
 const fallback = classText ? 'Please let me know what dates are available.' :
   'I’d like to ask about ' + (topic==='General Inquiry'?'your services':topic.toLowerCase()) + '.';
 const greeting='Hi Alena,\n\n'+classText+(note.value.trim()||fallback)+'\n\n';
 location.href='mailto:hello@pixelandwhisk.com?subject='+encodeURIComponent('Pixel & Whisk | '+topic)+'&body='+encodeURIComponent(greeting);
};
find('#copy').onclick=async function(){
 try{await navigator.clipboard.writeText('hello@pixelandwhisk.com');this.textContent='Address Copied'}
 catch{const range=document.createRange();range.selectNodeContents(find('.hint a'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);this.textContent=document.execCommand('copy')?'Address Copied':'Email Address Selected'}
};
find('.close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{
 if(e.target!==dialog)return;
 const b=dialog.getBoundingClientRect();
 if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close();
});

find('#compare').addEventListener('click',()=>{
 info.innerHTML=`<h2 id="dialog-title">Compare Tech Rates</h2>
 <p>Here’s how my direct rate compares with the hourly prices shown on <a href="https://www.taskrabbit.com/profile/alena-d" target="_blank" rel="noopener">my Taskrabbit profile</a>.</p>
 <div class="choice" role="group" aria-label="Service to compare"><button aria-pressed="true">Computer Help</button><button aria-pressed="false">Smart Home</button></div>
 <div class="totals" aria-live="polite">
 <p>Pixel &amp; Whisk <strong>$40/hr</strong></p>
 <p>Taskrabbit Listing <strong id="listed"></strong></p>
 <p id="difference"></p>
 </div>
 <p class="hint">The Taskrabbit rates shown here come from my San Francisco Bay Area listing on December 28, 2026. Taskrabbit prices may change. Your checkout total may vary.</p>
 <div class="buttons"><button class="btn" data-inquiry="Home Tech Help">Request Tech Help</button></div>`;
 const choices=info.querySelectorAll('.choice button');
 function update(which){
  choices.forEach((button,i)=>button.setAttribute('aria-pressed',i===which));
  const cents=which===0?5790:6355;
  find('#listed').textContent='$'+(cents/100).toFixed(2)+'/hr';
  find('#difference').textContent='My direct rate is $'+((cents-4000)/100).toFixed(2)+' less per hour.';
 }
 choices.forEach((button,i)=>button.onclick=()=>update(i));
 update(0);showForm(false);
});

const subject = find('#subject');
const sessions = find('#lengths');
let groupSize = 2;
let sessionIndex = 0;
let quoteRequested = false;
const money = classRates.money;
const quote = () => classRates.quote(sessionIndex, groupSize);
const studentCount = n => n + (n === 1 ? ' student' : ' students');

function summary() {
  const q = quote();
  return subject.value + ' · ' + q.minutes + ' minutes · ' + studentCount(q.students) +
    '\n' + money(q.total) + ' group fee (' + money(q.each) + ' per student, estimated).';
}
function renderClass() {
  const q = quote();
  find('#minus').disabled = q.students === 1;
  find('#plus').disabled = q.students === 6;
  find('#headcount').textContent = q.students + (q.students===1 ? ' Student' : ' Students');
  find('#share').textContent = (q.total % q.students ? '≈ ' : '') + money(q.each);
  find('#breakdown').textContent = money(q.total) + ' total for ' + studentCount(q.students) + ' · ' + q.minutes + ' minutes';
  const park = find('#park');
  while (park.childElementCount > q.students) park.lastElementChild.remove();
  while (park.childElementCount < q.students) {
    const sprite = new Image();
    sprite.alt = '';
    sprite.src = 'student-' + park.childElementCount + '.webp';
    park.append(sprite);
  }
}

sessions.innerHTML = classRates.sessions.map((s, i) =>
  '<label><input type="radio" name="length" value="'+i+'" '+(i===0?'checked':'')+'>'+
  '<span><b>'+s.minutes+' min</b>'+money(classRates.quote(i,1).total)+' total</span></label>').join('');
function showCookingTip() {
  find('#cooking-tip').hidden = subject.value !== 'Cooking & Baking';
}
subject.addEventListener('change',showCookingTip);
showCookingTip();
sessions.onchange = e => {sessionIndex = Number(e.target.value); renderClass()};
find('#minus').onclick = () => {if (groupSize>1) {groupSize--; renderClass()}};
find('#plus').onclick = () => {if (groupSize<6) {groupSize++; renderClass()}};
renderClass();

function goToClasses(topic) {
  if (dialog.open) dialog.close();
  if (topic) subject.value=topic;
  showCookingTip();
  const area=find('#classes');
  area.focus({preventScroll:true});
  area.scrollIntoView({block:'start'});
}
document.addEventListener('click', event => {
  const btn=event.target.closest('[data-plan]');
  if (btn) goToClasses(btn.dataset.plan);
});

if(location.hash==='#kitchen'){
 find('#culinary').scrollIntoView({behavior:'instant'});
 history.replaceState(null,'','#culinary');
 details('culinary');
}
