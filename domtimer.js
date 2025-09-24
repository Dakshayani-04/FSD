var time=600;
 const timer= setInterval(function(){
    time=time - 1 ;
    console.log(parseInt(time/60),':',time%60);
    document.getElementsByClassName("class1")[0].innerText=parseInt(time/60);
    document.getElementsByClassName("class2")[0].innerText=time%60;
 },1000)