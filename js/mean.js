// let btn_task=document.querySelector(".task_btn");
// let task_input=document.querySelector(".task_input");
// let no_task =document.querySelector('.no_task');
// let add_task=document.querySelector(".all_tasks");

// let chikempty=()=>{
//     if(add_task.childElementCount==0){
        
//  no_task.classList.remove('none');    }
//     else{
//        no_task.classList.add('none');
//     }
// }

// let add_tasks=()=>{
//     chikempty()

// let value_task=task_input.value;
// add_task.innerHTML+= `<div class="alert alert-danger">${value_task}
// <i class=" delete fa-solid fa-trash-can float-end my_icon"></i></div>`;
// task_input.value+="";


// }

// document.addEventListener("click",function(event){
// if(event.target.classList.contains("delete")){
//     event.target.parentElement.remove();
// }
// chikempty()


// })

// btn_task.addEventListener('click',add_tasks)

// if (event.target.classList.contains="delete") {
//     event.target.remove();
    
// }
// };


let task_add=document.querySelector(".all_tasks");
let task_btn=document.querySelector(".task_btn");
let task_no=document.querySelector(".task_no");
let task_input=document.querySelector(".task_input");


let chikempty=()=>{
   
    if(task_add.querySelectorAll(".alert").length == 0){
        task_no.classList.remove('none');
    } else {
        task_no.classList.add('none');
    }
}
chikempty();

let clear=()=>{
    let value = task_input.value.trim();
    if(value==="") return;

    task_add.innerHTML+=`<div class="alert alert-danger mt-2">${task_input.value}
        <i class="fa-solid fa-trash float-end icon_input delete"></i>
    </div>`;

    task_input.value="";
    chikempty();
};


task_btn.addEventListener("click",clear);

document.addEventListener("click",function(event){
    if (event.target.classList.contains("delete")) {
        event.target.parentElement.remove();
    }
    chikempty();
});













