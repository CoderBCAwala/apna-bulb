const bulb = document.querySelector(".bulb")
const btn = document.querySelector("button")

count = 0
btn.addEventListener("click",function(){
    if (count == 0) {
    bulb.style.backgroundColor = "yellow"
    btn.innerHTML = "OFF"
    count = 1
    }
    else{
        bulb.style.backgroundColor = "transparent"
        btn.innerHTML = "ON"
        count = 0
    }
})

