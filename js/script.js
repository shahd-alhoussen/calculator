var result =document.querySelector(".result")
var output=" "
function num(value){
   output +=value
   result.textContent = output
}
function clearall(){
   output=" "
   result.textContent ="0"
}
function deletlast(){
   output=output.slice(0,-1)
   result.textContent=output
}
function equal(){
   output = eval(output).toString();
 result.textContent=output
}
