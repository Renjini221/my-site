const words =["a coder","a student","a boba lover"];
 let wi=0,ci=0,deleting =false;
 const el=document.getElementById("typing");

 function type(){
    const word=words[wi];  
    if(!deleting){
        el.textContent=word.slice(0,++ci);
        if(ci===word.length){
            deleting=true;
            setTimeout(type,1400);
            return;
        }
    }else{
        el.textContent=word.slice(0,--ci);
        if(ci==0){
            deleting=false;
            wi=(wi+1)%words.length;
        }
    }
    setTimeout(type,deleting?60:100);
 }
 type();