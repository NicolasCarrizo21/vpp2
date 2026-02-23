document.getElementById("formularioContacto").addEventListener("submit",function(e){
    e.preventDefault();

    let nombre = document.getElementById ("nombreyapellido").value;
    let email2 = document.getElementById ("email2").value;
    let telefono2 = document.getElementById ("telefono2").value;
    let mensaje = document.getElementById ("mensaje").value;

    if(nombre===""|| email2===""||telefono2===""||mensaje===""){
        alert("Por favor complete todos los campos");
        return false;
    }
    alert("Formulario enviado correctamente");

    document.getElementById("formularioContacto").reset();

});