document.getElementById("studentForm").addEventListener("submit", function(event){

event.preventDefault();

let name=document.getElementById("name").value.trim();
let roll=document.getElementById("roll").value.trim();
let branch=document.getElementById("branch").value;
let email=document.getElementById("email").value.trim();
let mobile=document.getElementById("mobile").value.trim();
let skill=document.getElementById("skill").value;

if(name=="" || roll=="" || branch=="" || email=="" || mobile=="" || skill=="")
{
alert("Please fill all fields");
return;
}

if(!email.includes("@"))
{
alert("Enter valid email");
return;
}

if(mobile.length!=10 || isNaN(mobile))
{
alert("Mobile number must be 10 digits");
return;
}

let lastDigit=parseInt(roll.charAt(roll.length-1));

let validationMessage="";

if(lastDigit%2==0)
{
validationMessage="Roll Number ends with EVEN digit";
}
else
{
validationMessage="Roll Number ends with ODD digit";
}

let skillMessage=generateSkill(skill);

document.getElementById("output").innerHTML=

"<h2>Student ID Card</h2>"+

"<p><b>Name :</b> "+name+"</p>"+

"<p><b>Roll No :</b> "+roll+"</p>"+

"<p><b>Branch :</b> "+branch+"</p>"+

"<p><b>Email :</b> "+email+"</p>"+

"<p><b>Mobile :</b> "+mobile+"</p>"+

"<p>"+validationMessage+"</p>"+

"<p>"+skillMessage+"</p>";

displayTechnology();

});

function generateSkill(skill)
{

if(skill=="Beginner")
{
return "Skill Level : Beginner";
}
else if(skill=="Intermediate")
{
return "Skill Level : Intermediate";
}
else
{
return "Skill Level : Advanced";
}

}

function displayTechnology()
{

let technology=["HTML","CSS","JavaScript"];

let result="";

technology.forEach(function(item){

result=result+"<li>"+item+"</li>";

});

document.getElementById("techList").innerHTML=result;

}