let count=0;
const value=document.getElementById("count");
const increaseBtn=document.getElementById("increase");
const decreaseBtn=document.getElementById("decrease");
const resetBtn=document.getElementById("reset");    

document.getElementById("title").textContent="Counter";
increaseBtn.addEventListener("click",function(){
    count++;
    value.textContent=count;
    
});
decreaseBtn.addEventListener("click",function(){
    count--;
    value.textContent=count;    
});
resetBtn.addEventListener("click",function(){
    count=0;
    value.textContent=count;    
});