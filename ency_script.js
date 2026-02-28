// let text="javascript";
// let encode= window.btoa(text);
// // alert(encode);
// let decode= window.atob(encode);
// alert(decode);
var texar = document.getElementById("te");
var result = document.getElementById("res");
var select = document.getElementById("sele");

texar.addEventListener("input" ,()=>{
    makres();
});
select.addEventListener("change",()=>{
    makres();
});
function makres(){
    if(select.value =="decode"){
result.value = window.atob(texar.value);
    }else if(select.value =="encode"){
        result.value = window.btoa(texar.value);
}
}
