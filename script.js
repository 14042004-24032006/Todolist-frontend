const inputdata=document.getElementById("inputtask")
const add=document.getElementById("addbtn")
const del=document.getElementById("delbtn")
const list=document.getElementById("task")
//add
//fetch data from server code
async function load(){
    const res=await fetch("https://todolist-backend-bslj.onrender.com/");
    const data=await res.json();

    data.forEach(task => {
        const li=document.createElement("li");
        li.textContent=task;
        list.appendChild(li);
    });
}
load();

add.addEventListener("click",()=>{
    const value=inputdata.value.trim();
    if(value===""){
        alert("Enter the task");
        return;
    }
    const li=document.createElement("li");
    li.textContent=value;
    list.appendChild(li);
    inputdata.value=" ";
});
//del
del.addEventListener("click",()=>{
    const first=list.firstElementChild;
    if(first){
        first.remove();
    }
});
