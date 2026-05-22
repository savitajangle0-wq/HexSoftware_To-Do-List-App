document.addEventListener("DOMContentLoaded",()=>{
    const taskInput=document.getElementById("taskInput");
    const Addbtn=document.getElementById("Addbtn");
    const tasklist=document.getElementById("tasklist");

    let savedTasks=JSON.parse(localStorage.getItem("tasks")) ||[];

    function saveToLocalStorage(){
        localStorage.setItem("tasks",JSON.stringify(savedTasks));
    }
    
    function renderTasks(){
        tasklist.innerHTML="";
        savedTasks.forEach((task, index)=>{
            const li=document.createElement("li");
            li.textContent= task.text;
            if(task.completed){
                li.classList.add("completed");
            }

            li.addEventListener("click",()=>{
                savedTasks[index].completed=!savedTasks[index].completed;
                saveToLocalStorage();
                renderTasks();
            });

            const deletebtn=document.createElement("button");
            deletebtn.textContent="X";
            deletebtn.className="delete-btn";
            deletebtn.addEventListener("click",(e)=>{
                e.stopPropagation();
                savedTasks.splice(index,1);
                saveToLocalStorage();
                renderTasks();

            });

            li.appendChild(deletebtn);
            tasklist.appendChild(li);
        });
    }

    Addbtn.addEventListener("click",()=>{
        const taskText=taskInput.value.trim();
        if(taskText!==""){
            savedTasks.push({text:taskText,completed:false});
            saveToLocalStorage();
            renderTasks();
            taskInput.value="";
        }
    });

    taskInput.addEventListener("keypress",(e)=>{
        if(e.key==="Enter"){
            Addbtn.click();
        }
    });

    renderTasks();


})