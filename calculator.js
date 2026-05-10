let display = document.getElementById("display");
let btn = document.getElementById("btn");
function displaynum(n){
    display.value +=n;

}
function calculate(){
    display.value = eval(display.value);
}
function clearall(){
    display.value =" ";
}
function deleteone(){
    display.value = display.value.slice(0,-1);
}