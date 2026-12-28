(() => {
const $ = selector => document.querySelector(selector);
const box = $('dialog'), input = $('dialog input'), log = $('#log');
const trigger = document.createElement('button');
trigger.id = 'open';
trigger.setAttribute('aria-label', 'Open terminal');
trigger.setAttribute('aria-haspopup', 'dialog');
const prompt = $('#role').previousElementSibling;
prompt.replaceWith(trigger);
trigger.append(prompt, $('#role'));
const links = {};
for (const a of document.querySelectorAll('footer a')) {
  const key = a.querySelector('[aria-label]') || a;
  const name = key.getAttribute('aria-label').toLowerCase();
  links[name === 'cv' ? 'resume' : name] = a.href;
}
function print(text,cls=''){
 const d=document.createElement('div');d.className=cls;d.textContent=text;log.append(d);return d
}
function link(label,url){
 const a=document.createElement('a');a.textContent=label+' ↗';a.href=url;a.target='_blank';a.rel='noopener noreferrer';print('').append(a)
}
const commands={
 help(){print('Type a command or tap one below.\n\nabout       A little about me\nexperience  What I work on\nprojects    Personal projects\ncontact     Get in touch\nresume      View my résumé\nclear       Clear the screen\nexit        Back to the landing page')},
 about(){print('I’m Will, a DevOps engineer based in Chicago. I build tools that make software easier to ship. Lately I’ve been running AI models locally and experimenting with coding agents.')},
 experience(){print('DevOps & release engineering\n\nI build Azure DevOps pipelines, manage Azure infrastructure with Terraform, and integrate Snyk security checks into builds.')},
 projects(){print('Habit tracker\nA year of daily habits in a contribution grid. Built with Cloudflare Pages and Supabase.');link('Open habit tracker','https://my-habits-wd26.pages.dev/');print('Local AI lab\nTesting models and coding agents across Windows and Linux.');link('More on GitHub',links.github)},
 contact(){link('willgarydunn@gmail.com',links.email);link('LinkedIn',links.linkedin);link('GitHub',links.github)},
 resume(){link('William Dunn · Résumé (PDF)',links.resume)},
 clear(){log.replaceChildren()},
 exit(){box.close()},
 whoami(){print('William Dunn · DevOps Engineer · Chicago, IL')},
 pwd(){print('/home/will/portfolio')},
 ls(){print('about  experience  projects  contact  resume')},
 history(){print(historyList.join('\n'))}
};
const historyList=[];let cursor=0;
function run(raw){
 const cmd=raw.trim().toLowerCase();input.value='';
 if(!cmd)return;
 historyList.push(cmd);cursor=historyList.length;
 print('> '+cmd,'cmd');
 if(Object.hasOwn(commands,cmd))commands[cmd]();else print('Unknown command. Try help.');
 log.scrollTop=log.scrollHeight
}
for(const cmd of ['about','experience','projects','contact','resume','clear','help']){
 const b=document.createElement('button');b.textContent=cmd;b.onclick=()=>run(cmd);$('.keys').append(b)
}
function show(){
 if(box.open)return;
 box.showModal();
 if(!log.childElementCount){print('William Dunn  /  Chicago, IL','cmd');print('Type help or choose a command below.')}
 if(matchMedia('(pointer:fine)').matches)input.focus();else $('#close').focus()
}
$('#open').onclick=show;$('#close').onclick=()=>box.close();
box.onclose=()=>{input.value='';$('#open').focus({preventScroll:true})};
$('form').onsubmit=e=>{e.preventDefault();run(input.value)};
document.addEventListener('keydown',e=>{
 if(!box.open&&e.key==='/'&&!e.metaKey&&!e.ctrlKey){e.preventDefault();show();input.focus()}
 if(!box.open)return;
 if(e.ctrlKey&&e.key==='l'){e.preventDefault();run('clear')}
 if(e.target!==input)return;
 if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();cursor=Math.max(0,Math.min(historyList.length,cursor+(e.key==='ArrowUp'?-1:1)));input.value=historyList[cursor]||''}
 if(e.key==='Tab'&&input.value&&!e.shiftKey){const hits=Object.keys(commands).filter(k=>k.startsWith(input.value.toLowerCase()));if(hits.length===1&&input.value!==hits[0]){e.preventDefault();input.value=hits[0]}}
});
})();
