let counter=0;
let interval;


//start section
document.getElementById("btnstart").addEventListener("click",function(){
    if (interval) return;
    interval=setInterval(() => {
    counter++;
    document.getElementById("p1").innerHTML = counter;
    if(counter===20){
        clearInterval(interval);
    }
  }, 1000);
})


//stop section


document.getElementById("btnstop").addEventListener("click",function(){
    clearInterval(interval);
    interval = null;

})

//reset section

document.getElementById("btnreset").addEventListener("click",function(){
    clearInterval(interval);
    counter=0;
    document.getElementById("p1").innerHTML = counter;
    
})