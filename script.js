/* =====================================
Minecraft Clan Network V2
JavaScript KOMPLETT
===================================== */



let clanData = {

users:[

{
name:"Owner",
password:"OWNER123",
role:"Owner",
xp:1000
},

{
name:"Admin",
password:"ADMIN123",
role:"Admin",
xp:500
},

{
name:"Supporter",
password:"SUPPORT123",
role:"Supporter",
xp:300
}

],


applications:[],


shops:[],


guides:[],


creators:[

{
name:"SteveYT",
link:"https://youtube.com"
},

{
name:"BlockMaster",
link:"https://twitch.tv"
}

]


};




let currentUser=null;






// ===============================
// SPEICHERN / LADEN
// ===============================



function saveData(){


localStorage.setItem(

"MCClanV2",

JSON.stringify(clanData)

);


}





function loadData(){


let data=

localStorage.getItem(
"MCClanV2"
);



if(data){

clanData=

JSON.parse(data);

}



loadCreators();

loadMembers();

updateXP();


}









// ===============================
// SEITEN
// ===============================


function showPage(page){



let pages=[

"home",
"bewerbung",
"shops",
"members",
"xp",
"catalog",
"login",
"profile",
"admin",
"support"

];



pages.forEach(function(p){



let element=

document.getElementById(p);



if(element){

element.classList.add("hidden");

}


});



let target=

document.getElementById(page);



if(target){

target.classList.remove("hidden");

}



}









// ===============================
// LOGIN SYSTEM
// ===============================



function loginUser(){



let username=

document.getElementById(
"username"
).value;



let password=

document.getElementById(
"password"
).value;





let user=

clanData.users.find(

u=>

u.name===username &&

u.password===password

);





if(user){


currentUser=user;



alert(

"Willkommen "+

user.name+

" | Rolle: "+

user.role

);



showPage("profile");



loadProfile();



}

else{


alert(

"Login falsch"

);


}



}









// ===============================
// PROFIL
// ===============================


function loadProfile(){



let box=

document.getElementById(
"profileData"
);



if(!currentUser){


box.innerHTML=

"Nicht eingelog