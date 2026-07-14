/* =====================================
Minecraft Clan Network V3
JavaScript KOMPLETT
===================================== */


let clanData = {

users:[

{
name:"Owner",
password:"OWNER123",
role:"Owner",
xp:2000,
inventory:[]
},

{
name:"Admin",
password:"ADMIN123",
role:"Admin",
xp:1000,
inventory:[]
},

{
name:"Supporter",
password:"SUPPORT123",
role:"Supporter",
xp:500,
inventory:[]
}

],


codes:[

"OWNER123",
"ADMIN123",
"SUPPORT123"

],



applications:[],


shops:[],


guides:[],


creators:[

{
name:"SteveYT",
link:"https://youtube.com"
}

],


cosmetics:[]


};



let currentUser=null;








// ==========================
// SPEICHERN
// ==========================


function saveData(){

localStorage.setItem(

"MC_CLAN_V3",

JSON.stringify(clanData)

);


}







function loadData(){


let data=

localStorage.getItem(
"MC_CLAN_V3"
);



if(data){

clanData=

JSON.parse(data);

}



loadCreators();

loadMembers();

loadGuides();

updateXP();


}









// ==========================
// SEITEN
// ==========================


function showPage(page){


let pages=[

"home",
"bewerbung",
"shops",
"guides",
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









// ==========================
// LOGIN
// ==========================


function loginUser(){



let name=

document.getElementById(
"username