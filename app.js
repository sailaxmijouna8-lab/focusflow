const input=document.getElementById('taskInput');
const priority=document.getElementById('priority');
const addBtn=document.getElementById('addBtn');
const clearBtn=document.getElementById('clearBtn');
const list=document.getElementById('taskList');
const count=document.getElementById('count');
const empty=document.getElementById('empty');

let tasks=JSON.parse(localStorage.getItem('focusflow_tasks')||'[]');

function save(){localStorage.setItem('focusflow_tasks',JSON.stringify(tasks));}
function render(){
  list.innerHTML='';
  tasks.forEach((task,index)=>{
    const li=document.createElement('li');
    li.className='task'+(task.done?' done':'');
    li.innerHTML=`<input type="checkbox" ${task.done?'checked':''} aria-label="Complete task">
      <span class="text"></span><span class="badge">${task.priority}</span>
      <button class="delete" aria-label="Delete task">×</button>`;
    li.querySelector('.text').textContent=task.text;
    li.querySelector('input').onchange=()=>{tasks[index].done=!tasks[index].done;save();render();};
    li.querySelector('.delete').onclick=()=>{tasks.splice(index,1);save();render();};
    list.appendChild(li);
  });
  const remaining=tasks.filter(t=>!t.done).length;
  count.textContent=`${remaining} ${remaining===1?'task':'tasks'} remaining`;
  empty.style.display=tasks.length?'none':'block';
}
function add(){
  const text=input.value.trim();
  if(!text)return;
  tasks.push({text,priority:priority.value,done:false});
  input.value=''; save(); render(); input.focus();
}
addBtn.onclick=add;
input.addEventListener('keydown',e=>{if(e.key==='Enter')add();});
clearBtn.onclick=()=>{tasks=tasks.filter(t=>!t.done);save();render();};
render();
