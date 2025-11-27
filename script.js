document.querySelectorAll('.num').forEach(input => {
    input.addEventListener('input', () => {
        input.value = input.value.replace(",", ".");
        input.value = input.value.replace(/[a-zA-Z]/g, "");

        if (isNaN(input.value) && input.value !== "") {
            input.classList.add("error");
        } else {
            input.classList.remove("error");
        }
        marcarChecks();
    });
});


function marcarCampos() {
    let opcion = document.getElementById("opcion").value;

    let campos = ["v","x","t"];
    campos.forEach(id => {
        document.getElementById(id).classList.remove("requerido");
    });

    if (opcion === "x") marcar(["v","t"]);
    if (opcion === "v") marcar(["x","t"]);
    if (opcion === "t") marcar(["x","v"]);
}

function marcar(lista) {
    lista.forEach(id => {
        document.getElementById(id).classList.add("requerido");
    });
}


function marcarChecks(){
    let campos = ["v","x","t"];
    campos.forEach(id => {
        let val = document.getElementById(id).value;
        let chk = document.getElementById("chk_"+id);

        if(val === ""){
            chk.innerHTML = "X";
            chk.style.color = "red";
        } else {
            chk.innerHTML = "✔";
            chk.style.color = "green";
        }
    });
}


function reiniciar(){
    document.querySelectorAll(".num").forEach(e=>e.value = "");
    marcarChecks();
    document.getElementById("resultado").innerHTML="";
    document.getElementById("explicacion").innerHTML="";
}

function limpiarHistorial(){
    document.getElementById("historial").innerHTML="";
}


function calcular(){

    let opcion = document.getElementById("opcion").value;

    let v = document.getElementById("v").value;
    let x = document.getElementById("x").value;
    let t = document.getElementById("t").value;

    v = v ? parseFloat(v) : null;
    x = x ? parseFloat(x) : null;
    t = t ? parseFloat(t) : null;

    switch(opcion){

        case "x":
            if(v!==null && t!==null){
                let r = v * t;
                mostrar(r + " m", "x = v · t");
            } else faltan("v y t");
            break;

        case "v":
            if(x!==null && t!==null){
                let r = x / t;
                mostrar(r + " m/s", "v = x / t");
            } else faltan("x y t");
            break;

        case "t":
            if(x!==null && v!==null){
                let r = x / v;
                mostrar(r + " s", "t = x / v");
            } else faltan("x y v");
            break;
    }
}

function mostrar(resultado,formula){
    document.getElementById("resultado").innerHTML=resultado;
    document.getElementById("explicacion").innerHTML=formula;
    document.getElementById("historial").innerHTML+="--> "+formula+" → "+resultado+"<br>";
    document.getElementById("sonido").play();
}

function faltan(msg){
    document.getElementById("resultado").innerHTML=" Faltan datos: "+msg;
    document.getElementById("explicacion").innerHTML="";
}
