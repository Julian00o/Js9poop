// console.log(document);
// document.getElementById("myId");//получает элемент по id
// document.getElementsByClassName("cls"); //получает элемент по классу
// document.getElementsByTagName("div");//получает элементо по тегу

// document.querySelector(".cls");//элемент по селектору
// document.querySelectorAll(".p");//все элементы по селектору

//-------------------------------------------------------------

// const title = document.getElementById("pop");
// console.log(title);

// const koka = document.getElementsByClassName("lol");
// console.log(koka, `getElementsByClassName`);

// const tema = document.getElementsByTagName("#boom");
// console.log(tema);

// const tema2 = document.querySelector("wow");
// console.log(tema2);

// const allTags = document.querySelectorAll("kok");
// console.log(allTags);


// title.innerText = "Alibek"
// koka[1].innerText = "Ali"
// tema[0].innerText = "moon"
// tema2.innerText = "air"
// allTags.innerText = "man"



//--------------------------------------------------------------




const ty = document.querySelector("#ty");
ty.style.backgroundColor = "blue";
ty.style.width = "200px";
ty.style.height = "200px";
console.log(ty.style);


const btn = document.querySelector("#btn");
const btn2 = document.querySelector("#btn2");

btn.onclick = function(){
	// alert('кнопка нажата')
	ty.style.backgroundColor = "red";
	ty.style.borderRadius = '0%'
}

btn2.onclick = function(){
	ty.style.backgroundColor = "blue";
	ty.style.borderRadius = "100%";
}


//------------------------------------------------------------------


const p1 = document.querySelector("#p1");
p1.style.width = "300px";
p1.style.marginLeft = '0px';

console.log(p1.style);



const p2 = document.querySelector("#p2");
p2.style.width = "200px";
p2.style.marginLeft = '1200px';
p2.style.marginTop = '0px';

console.log(p2.style);



const r1 = document.querySelector("#r1");

p1.onclick = function(){
	// alert('кнопка нажата')
	r1.style.backgroundColor = "yellow";
}

p2.onclick = function(){
	r1.style.backgroundColor = "black";
}
