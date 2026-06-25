const API = "http://localhost:3000/api";

document
.getElementById("registroForm")
.addEventListener("submit", async (e) => {

    e.preventDefault();

    const nombre =
        document.getElementById("nombre").value;

    const email =
        document.getElementById("email").value;

    const password =
        document.getElementById("password").value;

    try {

        const response = await fetch(
            `${API}/auth/registro`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    nombre,
                    email,
                    password
                })
            }
        );

        const data = await response.json();

        if (response.ok) {

            document.getElementById(
                "mensaje"
            ).innerText =
                "Usuario registrado correctamente";

            setTimeout(() => {

                window.location.href =
                    "login.html";

            }, 1500);

        } else {

            document.getElementById(
                "mensaje"
            ).innerText =
                data.mensaje;

        }

    } catch (error) {

        document.getElementById(
            "mensaje"
        ).innerText =
            "Error al conectar con el servidor";

    }

});