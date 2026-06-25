const API = "http://localhost:3000/api";

const token = localStorage.getItem("token");

async function cargarMascotas() {

const response = await fetch(
`${API}/mascotas`,
{
headers:{
Authorization:`Bearer ${token}`
}
}
);

const mascotas = await response.json();

const lista =
document.getElementById(
"listaMascotas"
);

lista.innerHTML="";

mascotas.forEach(m=>{

lista.innerHTML += `
<li>
<div>
    <strong>${m.nombre}</strong><br>
    ${m.especie} - ${m.raza || "Sin raza"}<br>
    Edad: ${m.edad || 0} años
</div>

<button onclick="eliminar(${m.id})">
🗑 Eliminar
</button>
</li>
`;

});

}

document
.getElementById("mascotaForm")
.addEventListener(
"submit",
async(e)=>{

e.preventDefault();

const nombre =
document.getElementById("nombre").value;

const especie =
document.getElementById("especie").value;

const raza =
document.getElementById("raza").value;

const edad =
document.getElementById("edad").value;

await fetch(
`${API}/mascotas`,
{
method:"POST",
headers:{
"Content-Type":"application/json",
Authorization:`Bearer ${token}`
},
body:JSON.stringify({
nombre,
especie,
raza,
edad
})
}
);

cargarMascotas();

}
);

async function eliminar(id){

await fetch(
`${API}/mascotas/${id}`,
{
method:"DELETE",
headers:{
Authorization:`Bearer ${token}`
}
}
);

cargarMascotas();

}

cargarMascotas();