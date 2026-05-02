document.addEventListener("DOMContentLoaded", function() {

    const botones = document.querySelectorAll(".actividad button");

    const resultado = document.createElement("p");
    resultado.style.fontWeight = "bold";
    resultado.style.marginTop = "15px";
    resultado.style.textAlign = "center";

    document.querySelector(".actividad").appendChild(resultado);

    botones.forEach(function(boton) {

        boton.addEventListener("click", function() {

            const eleccion = boton.textContent;

            resultado.textContent = "🔥 Elegiste: " + eleccion;

            alert("Tu voto fue por: " + eleccion);

        });

    });

});