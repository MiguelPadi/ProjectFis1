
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

    let campos = ["v0","vf","a","x","t"];
    campos.forEach(id => {
        document.getElementById(id).classList.remove("requerido");
    });

    if (opcion === "t") marcar(["v0","vf","a"]);
    if (opcion === "vf") marcar(["v0","a","t"]);
    if (opcion === "v0") marcar(["vf","a","t"]);
    if (opcion === "x") marcar(["v0","a","t"]);
    if (opcion === "a") marcar(["vf","v0","t"]);
}

function marcar(lista) {
    lista.forEach(id => {
        document.getElementById(id).classList.add("requerido");
    });
}


function marcarChecks(){
    let campos = ["v0","vf","a","x","t"];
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

    let v0 = document.getElementById("v0").value;
    let vf = document.getElementById("vf").value;
    let a  = document.getElementById("a").value;
    let x  = document.getElementById("x").value;
    let t  = document.getElementById("t").value;

    v0 = v0 ? parseFloat(v0) : null;
    vf = vf ? parseFloat(vf) : null;
    a  = a  ? parseFloat(a)  : null;
    x  = x  ? parseFloat(x)  : null;
    t  = t  ? parseFloat(t)  : null;

    switch(opcion){

        case "t":
            if(vf!==null && v0!==null && a!==null){
                let r=(vf - v0) / a;
                mostrar(r + " s", "t = (Vf - V₀) / a");
            } else faltan("Vf, V₀ y a");
            break;

        case "vf":
            if(v0!==null && a!==null && t!==null){
                let r= v0 + a*t;
                mostrar(r + " m/s", "Vf = V₀ + a·t");
            } else faltan("V₀, a y t");
            break;

        case "v0":
            if(vf!==null && a!==null && t!==null){
                let r= vf - a*t;
                mostrar(r + " m/s", "V₀ = Vf - a·t");
            } else faltan("Vf, a y t");
            break;

        case "x":
            if(v0!==null && a!==null && t!==null){
                let r= v0*t + 0.5*a*t*t;
                mostrar(r + " m", "x = V₀·t + ½·a·t²");
            } else faltan("V₀, a y t");
            break;

        case "a":
            if(vf!==null && v0!==null && t!==null){
                let r= (vf - v0) / t;
                mostrar(r + " m/s²", "a = (Vf - V₀) / t");
            } else faltan("Vf, V₀ y t");
            break;
    }
}

function mostrar(resultado,formula){
    document.getElementById("resultado").innerHTML=resultado;
    document.getElementById("explicacion").innerHTML=formula;
    document.getElementById("historial").innerHTML+="-->z "+formula+" → "+resultado+"<br>";
    document.getElementById("sonido").play();
}

function faltan(msg){
    document.getElementById("resultado").innerHTML=" Faltan datos: "+msg;
    document.getElementById("explicacion").innerHTML="";
}
