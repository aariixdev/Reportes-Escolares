var total = 0;

function enviarReporte() {

    var nombre = document.getElementById("nombre").value;
    var grupo = document.getElementById("grupo").value;
    var situacion = document.getElementById("situacion").value;

    if (nombre == "" || grupo == "" || situacion == "") {

        alert("Completa todos los campos");

    } else {

        total = total + 1;

        var resultado = document.getElementById("resultado");

        resultado.innerHTML =
            "<h2>Reporte registrado</h2>" +
            "<p><b>Alumno:</b> " + nombre + "</p>" +
            "<p><b>Grupo:</b> " + grupo + "</p>" +
            "<p><b>Situación:</b> " + situacion + "</p>" +
            "<p><b>Número de reporte:</b> " + total + "</p>";

        if (total >= 3) {

            resultado.innerHTML +=
                "<p>El alumno ha acumulado 3 reportes. Se aplicará una suspensión dependiendo de la situación.</p>";

        }

        alert("Reporte enviado correctamente");

        document.getElementById("nombre").value = "";
        document.getElementById("grupo").value = "";
        document.getElementById("situacion").value = "";

    }
}