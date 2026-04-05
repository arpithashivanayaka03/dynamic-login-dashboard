function login(){

var name = document.getElementById("username").value;

if(name==""){
document.getElementById("error").innerHTML =
"Please enter your name";
return;
}

localStorage.setItem("username",name);

let count = localStorage.getItem("loginCount");

if(count==null){
count=1;
}else{
count=parseInt(count)+1;
}

localStorage.setItem("loginCount",count);

window.location.href="dashboard.html";

}