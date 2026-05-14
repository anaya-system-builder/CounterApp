const number = document.querySelector("#count");

let count =  localStorage.getItem("counterValue");
 

if(isNaN(count)){
    count = 0  
}

number.textContent = count;
colorUpdate()

function colorUpdate(){
    if(count > 0){
        number.style.color = "green"
    }else if(count < 0){
        number.style.color = "red"
    }else{
        number.style.color = "#02f8e7"
    }
}

function updateUI(){
    number.textContent = count
    localStorage.setItem("counterValue", count)
    colorUpdate()
}

document.querySelector(".increase").addEventListener("click", function(){
    if(count < 10){
        count++
        updateUI()

    }
})
document.querySelector(".decrease").addEventListener("click", function(){
    if(count > -10){
        count--
        updateUI()

    }
})
document.querySelector(".reset").addEventListener("click", function(){
    
        count = 0
        updateUI()
})

document.addEventListener("keydown", function(event){
    if(event.key === "ArrowUp"){
        if(count < 10){
            count++
            updateUI()
        }
        
    }else if(event.key === "ArrowDown"){
        if(count > -10){
            count--
            updateUI()
        }
    }else if(event.key === "r"){
        
            count = 0
            updateUI()
        }
})
    



