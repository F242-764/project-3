let text="fara nassif ";
let enc= btoa(text);//للتشفير 
let ena=atob(enc);//لفك التشفير 

alert(enc);
let text_ar=document.getElementById("text");
let result=document.getElementById("result");
var select=document.getElementById("select");
text_ar.addEventListener("input",()=>{make()});
select.addEventListener("change",()=>{make()});
function make(){
    if(select.value == "decode"){
result.value= window.atob (text_ar.value);
    }else if(select.value == "encode"){
result.value= window.btoa(text_ar.value);
    }
}
