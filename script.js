const inputbox=document.getElementById("input-box");
const listcontainer=document.getElementById("list-container");

// add task
function addTask(){
    // empty save give alert message
    if(inputbox.value === ''){
        alert("you must write something!");
    }

    else{
        let li=document.createElement("li");
        li.innerHTML=inputbox.value;
        listcontainer.appendChild(li);
        // remove icon
        let span =document.createElement("span");
        span.innerHTML="\u00d7";
        li.appendChild(span);
    }
    inputbox.value="";
    saveData();
}

listcontainer.addEventListener("click",function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
    }
    else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
    }
},false);

// store the list in browser
function saveData(){
    localStorage.setItem("data",listcontainer.innerHTML);
}

function showlist(){
    listcontainer.innerHTML = localStorage.getItem("data");
}
showlist();