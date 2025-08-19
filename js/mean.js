// var user ={
//     name :"omar",
//     age:24,


// }

// console.log(user.name);




// let car ={
//     name:"marsid",
//     price:20000,
//     model:2021,
//     color:"red",
//     movdiv:function(){
//         console.log("red")
        
//     }
// }
// car.movdiv();


// var user= {
//     name:"ali",
//     age:30,

// }


// user.name="hssan",


// console.log(user.google);

// let product = {
//     name:"iphone",
//     price:2000,
//     onSla:false,
// }
// let product2 = {
//     name:"iphone1",
//     price:20002,
//     onSla:true,
// }
// let product3 = {
//     name:"iphone2",
//     price:20001,
//     onSla:false,
// }


// let btn =document.querySelector(".my_btn")

// let none= document.querySelector(".no_card");


// function hide(){
//   none.classList.add('none');

// }
// btn.addEventListener("click",hide)


// let color=[  "mahemed", 8848, "hassan", 88484]



// var x =color.pop();

// console.log(x);


// 







// revers   pop push unshift shift slice  
// let x =color.indexOf("hassan");


// let color=[  "mahemed", 8848, "hassan", 88484]


// let x = color.join ("| ",2,"  " );
// console.log(x);









let name_prduct = document.getElementById("name_prduct");
let same_prduct = document.getElementById("same_prduct");
let iame_prduct = document.getElementById("iame_prduct");
let dame_prduct = document.getElementById("dame_prduct");
let btn = document.getElementById("my_btn");

let addprudectarea = [];


if (window.localStorage.getItem("prducts") != null) {
  addprudectarea = JSON.parse(window.localStorage.getItem("prducts"));
}

display_prudect();


function addprudect() {
  let prudectvalue = {
    valueName: name_prduct.value,
    valueid: same_prduct.value,
    valueprice: iame_prduct.value,
    valuedes: dame_prduct.value,
  };

  addprudectarea.push(prudectvalue);
  display_prudect();
  clear_Value();

  window.localStorage.setItem("prducts", JSON.stringify(addprudectarea));
  console.log(JSON.parse(window.localStorage.getItem("prducts")));
}


function clear_Value() {
  name_prduct.value = "";
  iame_prduct.value = "";
  dame_prduct.value = "";
  same_prduct.value = "";
}


function display_prudect() {
  let cartona = "";

  for (let i = 0; i < addprudectarea.length; i++) {
    cartona += `
      <tr>
        <td>${addprudectarea[i].valueName}</td>
        <td>${i + 1}</td>
        <td>${addprudectarea[i].valueprice}</td>
        <td>${addprudectarea[i].valuedes}</td>
        <td>
          <button class="btn btn-success btn-outline-warning w-100">update</button>
        </td>
        <td>
          <button onclick="delet_item(${i})" class="btn btn-danger w-100 btn-outline-dark">delete</button>
        </td>
      </tr>
    `;
  }

  document.getElementById("display_pruducts").innerHTML = cartona;
}


function delet_item(index) {
  addprudectarea.splice(index, 1);
  display_prudect();
  window.localStorage.setItem("prducts", JSON.stringify(addprudectarea));
}


btn.addEventListener("click", addprudect);










