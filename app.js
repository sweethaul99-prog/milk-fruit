const ids=["milkDate","milkBlue","milkGreen","straw","rasp","cher","blue","black","notes"];
function save(){
 let d={};ids.forEach(i=>d[i]=document.getElementById(i).value);
 localStorage.setItem("stockWhite",JSON.stringify(d));
}
function load(){
 let d=JSON.parse(localStorage.getItem("stockWhite")||"{}");
 ids.forEach(i=>{if(d[i]!==undefined)document.getElementById(i).value=d[i];});
}
function clearAll(){
 if(confirm("Clear all?")){ids.forEach(i=>document.getElementById(i).value="");localStorage.removeItem("stockWhite");}
}
load();