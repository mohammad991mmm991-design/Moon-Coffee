function login(){


let user =
document.getElementById("username").value;


let pass =
document.getElementById("password").value;



if(user==="m" && pass==="1491"){


localStorage.setItem(
"adminLogin",
"true"
);



window.location.href="admin.html";



}

else{


document.getElementById("error").innerHTML =
"❌ نام کاربری یا رمز اشتباه است";


}



}
