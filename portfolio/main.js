const $ = s => document.querySelector(s);
const gallery = $("#gallery"), rows = $("#rows"), filters = $("#filters"), dialog = $("dialog"), detail = $("#detail");
const tags = p => '<div class="tags">'+p.tags.map(t=>'<span>'+t+'</span>').join("")+'</div>';
const picture = p => '<img alt="" src="'+p.id+'.webp"'+(p.extra?' loading="lazy"':'')+'>';
const med = '<svg class="med" viewBox="0 0 32 22" aria-hidden="true"><path fill="#fff" stroke="#172442" stroke-width="1.5" d="M6 3h20v17H6z"/><path fill="#172442" d="M11 1h10v5H11z"/><path fill="#fe584b" d="M14 8h4v3h3v3h-3v3h-4v-3h-3v-3h3z"/></svg>';
for(const p of projects){
 const block = document.createElement("article");
 block.className=p.extra?"row":"card";
 block.dataset.id=p.id;
 block.innerHTML='<div class="cover">'+(p.id==="medico"?med:picture(p))+'</div><div class="copy"><h3><button aria-haspopup="dialog">'+p.title+'</button></h3><p>'+p.summary+'</p>'+(p.extra?'':tags(p))+'</div><span class="plus" aria-hidden="true">+</span>';
 block.querySelector("button").addEventListener("click",()=>openProject(p));
 (p.extra?rows:gallery).append(block);
 p.block=block;
}
for(const label of ["All","Apps","Bots","Games","Tools","Education"]){
 let button=document.createElement("button");
 button.textContent=label;
 button.setAttribute("aria-pressed",label==="All");
 button.addEventListener("click",()=>{
  for(const b of filters.children)b.setAttribute("aria-pressed",b===button);
  let visible=0, extra=0;
  for(const p of projects){
   p.block.hidden=label!=="All"&&!p.group.includes(label);
   if(!p.block.hidden){visible++; if(p.extra)extra++}
  }
  $("#contributions").hidden=extra===0;
  $("#count").textContent=visible+" projects shown";
 });
 filters.append(button);
}
const links = list => '<div class="links">'+list.map(([name,url])=>'<a class="btn" href="'+url+'" target="_blank" rel="noopener">'+name+'</a>').join("")+'</div>';
function show(html){
 detail.innerHTML=html;
 dialog.showModal();
 dialog.scrollTop=0;
}
function openProject(p){
 show((p.extra?'':'<div class="cover">'+picture(p)+'</div>')+'<div class="inside"><h2 id="title">'+p.title+'</h2>'+tags(p)+p.paragraphs.map(t=>'<p>'+t+'</p>').join('')+(p.links?links(p.links):"")+'</div>');
}
for(const b of document.querySelectorAll("[data-contact]")){
 b.addEventListener("click",()=>{
 const address="hello@pixelandwhisk.com";
 show('<div class="inside"><img width="55" src="cat.svg" alt=""><h2 id="title">Get in Touch</h2><p>Have a project in mind, a workshop idea, or a question about my work?</p><a class="address" href="mailto:'+address+'">'+address+'</a><div class="links"><button id="copy" class="btn" aria-live="polite">Copy Email</button><a class="btn" target="_blank" rel="noopener" href="https://www.linkedin.com/in/alenajd/">LinkedIn</a></div></div>');
 $("#copy").onclick=async e=>{
 const button=e.currentTarget;
 try{await navigator.clipboard.writeText(address);button.textContent="Email Copied"}
 catch{
 const range=document.createRange();range.selectNodeContents($(".address"));
 const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
 button.textContent=document.execCommand("copy")?"Email Copied":"Email Selected";
 }
 };
 });
}
$(".close").onclick=()=>dialog.close();
dialog.addEventListener("click",e=>{
 if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}
});
