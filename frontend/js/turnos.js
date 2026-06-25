const API = "http://localhost:3000/api";

const token = localStorage.getItem("token");

async function cargarMascotas(){

const r = await fetch(
`${API}/mascotas`,
{
headers:{
Authorization:`Bearer ${token}`
}
}
);

const mascotas = await r.json();

const select =
document.getElementById(
"mascota"
);

mascotas.forEach(m=>{

select.innerHTML += `
<option value="${m.id}">
${m.nombre}
</option>
`;

});

}

async function cargarVeterinarios(){

const r = await fetch(
`${API}/veterinarios`
);

const vets = await r.json();

const select =
document.getElementById(
"veterinario"
);

vets.forEach(v=>{

select.innerHTML += `
<option value="${v.id}">
${v.nombre}
</option>
`;

});

}

async function cargarTurnos(){

const r = await fetch(
`${API}/turnos`,
{
headers:{
Authorization:`Bearer ${token}`
}
}
);

const turnos = await r.json();

const lista =
document.getElementById(
"listaTurnos"
);

lista.innerHTML="";

turnos.forEach(t=>{

lista.innerHTML += `
<li>
<div>
    <strong>📅 ${t.fecha}</strong><br>
    🕒 ${t.hora}<br>
    🐾 ${t.mascota}<br>
    👨‍⚕️ ${t.veterinario}<br>
    Estado: ${t.estado}
</div>

<button onclick="cancelar(${t.id})">
❌ Cancelar
</button>
</li>
`;

});

}

document
.getElementById(
"turnoForm"
)
.addEventListener(
"submit",
async(e)=>{

e.preventDefault();

const fecha =
document.getElementById(
"fecha"
).value;

const hora =
document.getElementById(
"hora"
).value;

const mascota_id =
document.getElementById(
"mascota"
).value;

const veterinario_id =
document.getElementById(
"veterinario"
).value;

await fetch(
`${API}/turnos`,
{
method:"POST",
headers:{
"Content-Type":"application/json",
Authorization:`Bearer ${token}`
},
body:JSON.stringify({
fecha,
hora,
mascota_id,
veterinario_id
})
}
);

cargarTurnos();

}
);

async function cancelar(id){

await fetch(
`${API}/turnos/${id}/cancelar`,
{
method:"PUT",
headers:{
Authorization:`Bearer ${token}`
}
}
);

cargarTurnos();

}

cargarMascotas();
cargarVeterinarios();
cargarTurnos(); 