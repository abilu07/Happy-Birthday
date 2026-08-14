const btn = document.getElementById("unlockBtn");

btn.addEventListener("click", function(){

const pass =
document.getElementById("password").value;

if(pass==="BROTHER07"){

document.body.style.opacity="0";

setTimeout(function(){

window.location.href="journey.html";

},800);

}

else{

alert("😂 Wrong Password!\n\nNice Try!!");

}

});