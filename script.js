const screen = document.getElementById("screen")

function appendValue(value){
screen.value += value
}

function resetScreen(){
screen.value = ""
}

function del(){
let value = screen.value
screen.value = value.slice(0,-1)
}

function calculate(){
try{
screen.value = eval(screen.value)
}
catch{
screen.value = "Error"
}
}


const one = document.getElementById("one")
const two = document.getElementById("two")
const three = document.getElementById("three")
const body = document.body
const toggle = document.getElementById("circle")

one.addEventListener("click", function(){
body.classList.remove("active1","active2")
toggle.style.left="0"
})

two.addEventListener("click", function(){
body.classList.add("active1")
body.classList.remove("active2")
toggle.style.left="36%"
})

three.addEventListener("click", function(){
body.classList.add("active2")
body.classList.remove("active1")
toggle.style.left="65%"
})