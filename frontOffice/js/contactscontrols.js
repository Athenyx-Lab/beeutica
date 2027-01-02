n=document.getElementById("name");
m=document.getElementById("mail");
s=document.getElementById("subject");
msg=document.getElementById("message");
error_n=document.getElementById("name_error");
error_m=document.getElementById("mail_error");
error_s=document.getElementById("sub_error");
error_msg=document.getElementById("msg_error");
op=document.getElementById("op");
document.getElementById("form").addEventListener("submit",(e)=>{
    let b=true;
    error_n.textContent="";
    error_m.textContent="";
    error_s.textContent="";
    error_msg.textContent="";
    if(n.value.length >10 || n.value.length <3 || verif(n.value.trim())==-1){
        error_n.textContent="invalid name";
        b=false;
    }
    if(!m.value.trim().includes("@")){
        error_m.textContent="invalide mail";
        b=false;
    }
    if(s.value.length<12 || s.value.length>20 || verif(s.value.trim())==-1){
        error_s.textContent="invalide title";
        b=false;
    }
    if(msg.value.length>500){
        error_msg.textContent="text too long";
        b=false;
    }
    if(b==false){
        e.preventDefault();
    }
})
op.addEventListener('change',()=>{
        if(op.checked==1){
            msg.disabled=false;
        }
        else{
            msg.disabled=true;
        }
    })
function verif(ch){
    a=0;
    if(ch==""){
        a=-1;
    }
    else{
        for (let i=0;i<ch.length;i++) {
           if((ch[i].toUpperCase()<'A'|| ch[i].toUpperCase()>'Z') && ch[i]!==" "){
              a=-1;
           }
        }
    }
    return a;
}
