//Csillag Viktória
//2026.01.01
var szamlao = 0;
document.getElementById("gomb").onclick = () =>{
   ol = document.createElement("ol");
   let szovegek = ["első", "második", "harmadik"];
   
   for (let i = 0; i < 3; i++){
     const li = document.createElement("li");
     li.textContent = szovegek[i];
     ol.appendChild(li);
   }
   document.getElementById("lista").appendChild(ol);
}
document.getElementById("szamlalo").onclick = () =>{
    szamlao++;
    document.getElementById("ertek").value = szamlao;
}