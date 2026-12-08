const secs=[...document.querySelectorAll('section')],nav=document.getElementById('nav');
secs.forEach((s,i)=>{const a=document.createElement('a');a.href='#'+s.id;a.textContent=String(i+1).padStart(2,'0')+' '+s.dataset.t;nav.appendChild(a)});
const links=[...nav.children];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');const i=secs.indexOf(e.target);links.forEach((l,j)=>l.classList.toggle('on',i===j));links[i].scrollIntoView({inline:'center',block:'nearest'})}}),{rootMargin:'-30% 0px -50% 0px'});
secs.forEach(s=>io.observe(s));
addEventListener('scroll',()=>{const h=document.documentElement;document.getElementById('bar').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%'});
document.querySelectorAll('[data-tabs]').forEach(t=>{const bs=[...t.children],ps=[...t.parentNode.querySelectorAll(':scope>.pane')];bs.forEach((b,i)=>b.onclick=()=>{bs.forEach((x,j)=>{x.classList.toggle('on',i===j);ps[j].classList.toggle('on',i===j)})})});
const goals=['توظيف الطالبة بالمعرفة العلمية اللازمة لحياة مثل حياتها الإبداعية','إكساب الطالبات المهارات الأساسية','تنمية الاتجاهات الإيجابية نحو التفكير الناقد والتعاوني','الاستعداد في تكوين الموارد الحضارية وتوظيفها','تنمية القدرة على المشاركة والإبداع والابتكار','تنمية الميل نحو الدراسة العلمية والمعرفية المستمرة','توجيه ميول الطالبة نحو الطموح المعرفي المستقبلي'];
document.getElementById('goals').innerHTML=goals.map((g,i)=>`<details><summary>${String(i+1).padStart(2,'0')} · ${g.split(' ').slice(0,4).join(' ')}…</summary><p>${g}</p></details>`).join('');
const days=[['الأحد','حصة مراجعة وأنشطة صفية.'],['الاثنين','شرح درس جديد وتطبيقات.'],['الثلاثاء','أوراق عمل وتقويم تكويني.'],['الأربعاء','نشاط جماعي ومتابعة الواجبات.'],['الخميس','مراجعة أسبوعية واختبار قصير.']];
const wk=document.getElementById('wk'),wkt=document.getElementById('wkt');
function pick(i){[...wk.children].forEach((d,j)=>d.classList.toggle('on',i===j));wkt.textContent=days[i][0]+': '+days[i][1]}
days.forEach((d,i)=>{const e=document.createElement('div');e.textContent=d[0];e.onclick=()=>pick(i);wk.appendChild(e)});pick(0);
document.getElementById('tg').onclick=()=>{const r=document.documentElement,d=matchMedia('(prefers-color-scheme: dark)').matches;const cur=r.dataset.theme||(d?'dark':'light');r.dataset.theme=cur==='dark'?'light':'dark'};
