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
    e.preventDefault();
    if(n.value.length >10 || n.value.length <3 || verif(n.value.trim())==-1){
    error_n.textContent="invalid name";
    }
    if(m.value.trim().includes("@")==-1){
        error_m.textContent="invalide mail";
    }
    if(s.value.length<12 || s.value.length>20 || verif(s.value.trim())==-1){
        error_s.textContent="invalide title";
    }
    if(m.value.length>500){
        error_msg.textContent="text too long";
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
           if(ch[i].toUpperCase()<'A'|| ch[i].toUpperCase()>'Z'){
              a=-1;
           }
        }
    }
    return a;
}
