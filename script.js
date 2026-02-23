document.getElementById("formularioAdmicion").addEventListener("submit",function(e){
    e.preventDefault();

    let nombre = document.getElementById ("nombre").value;
    let fecha = document.getElementById ("fecha").value;
    let sala = document.getElementById  ("sala").value;
    let colegio = document.getElementById ("colegio").value;
    let nombrePadres = document.getElementById ("nombrePadres").value;
    let email = document.getElementById ("email").value;
    let telefono = document.getElementById ("telefono").value;
    let consulta = document.getElementById ("consulta").value;

    if(nombre===""|| fecha===""||sala===""||colegio===""||nombrePadres===""||email===""||telefono===""||consulta===""){
        alert("Por favor complete todos los campos");
        return false;
    }
    alert("Formulario enviado correctamente");

    document.getElementById("formularioAdmicion").reset();

});


