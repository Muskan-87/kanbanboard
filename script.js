window.onload = loadTasks;

function addTask(){
    let input=document.getElementById("taskInput");
    let text=input.value.trim();

    if(text==="") return;

    createTask(text,"todo");
    input.value="";
    saveTasks();
}

function createTask(text,columnId){

    let task=document.createElement("div");
    task.className="task";
    task.draggable=true;
    task.id="task"+Date.now();

    task.ondragstart=drag;

    task.innerHTML=`
        ${text}
        <button class="delete" onclick="deleteTask(this)">X</button>
    `;

    document.getElementById(columnId).appendChild(task);

    updateCount();
}

function allowDrop(e){ e.preventDefault(); }

function drag(e){
    e.dataTransfer.setData("text",e.target.id);
}

function drop(e){
    e.preventDefault();

    const id=e.dataTransfer.getData("text");
    e.currentTarget.appendChild(document.getElementById(id));

    saveTasks();
    updateCount();
}

function deleteTask(btn){
    btn.parentElement.remove();
    saveTasks();
    updateCount();
}

function updateCount(){
    document.getElementById("todoCount").innerText =
        document.querySelectorAll("#todo .task").length;

    document.getElementById("progressCount").innerText =
        document.querySelectorAll("#progress .task").length;

    document.getElementById("doneCount").innerText =
        document.querySelectorAll("#done .task").length;
}

function saveTasks(){
    let tasks=[];

    document.querySelectorAll(".column").forEach(col=>{
        col.querySelectorAll(".task").forEach(task=>{
            tasks.push({
                text:task.childNodes[0].textContent.trim(),
                column:col.id
            });
        });
    });

    localStorage.setItem("kanban",JSON.stringify(tasks));
}

function loadTasks(){
    let tasks=JSON.parse(localStorage.getItem("kanban"))||[];

    tasks.forEach(t=>{
        createTask(t.text,t.column);
    });

    updateCount();
}
