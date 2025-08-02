// 
let count=0 
countEl= document.getElementById("count-el")
saveEl = document.getElementById("save-el")
function increment(){
    count+=1
    countEl.innerText= count
}
function save(){
    let countStr = count +  " - "
    saveEl.textContent += countStr

    count =0
    SavEl.textContent = count
}