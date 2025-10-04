let btn=document.getElementById("up");
window.onscroll=function(){
 if(this.scrollY>=400){
    btn.style.display="block";
   }else{
      btn.style.display="none";
 }

}
btn.onclick=function(){
    scroll({top:0,
      left:0,
      behavior:"smooth"});

}