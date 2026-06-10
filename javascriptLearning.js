console.log("print statement");
const a=20;
const b=10;
console.log(a+b);
const str = "Devika"
console.log(str);
const arr=[1,2.4,"devika",false]
console.log(arr);
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);

}
arr[1]=3.1
console.log(arr[1]);

arr.push("sanjana");
console.log(arr);

arr.pop();
console.log(arr);

function example(){
    console.log("I am writing a function")

}

const p1 = document.getElementById("p1")
p1.innerHTML = "Print statement"

const input = document.getElementById("input")
const output = document.getElementById("inputField")
input.addEventListener("input",()=>{
    output.textContent= input.value
})

const first = document.createElement("h1")
first.textContent ="some text"
document.body.appendChild(first)

first.remove()


