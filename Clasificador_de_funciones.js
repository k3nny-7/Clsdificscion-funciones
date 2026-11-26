var b = document.getElementById("b");
var c = document.getElementById("c");
var func = document.getElementById("func");
var lineal = document.getElementById("lineal");
var afin = document.getElementById("afin");
var constante = document.getElementById("constante");
var sinFunc = document.getElementById("sinFunc");
var boton = document.getElementById("boton");
var archivo = document.getElementById("archivo");
var nombreArchivo = document.getElementById("nombreArchivo");

var ggbApi = null;

var opcionesGgb = {
    "appName": "classic",
    "width": 420,
    "height": 280,
    "showToolBar": false,
    "showAlgebraInput": true,
    "showMenuBar": false,
    "appletOnLoad": function (api) {
        ggbApi = api;
        api.setCoordSystem(-4, 4, -4, 4);
        api.evalCommand("f(x) = 0");
    }
};

var visor = new GGBApplet(opcionesGgb, true);
window.onload = function () {
    visor.inject("ggb-contenedor");
};

boton.onclick = function () {
    var numB = Math.floor(Math.random() * 7) - 3;
    var numC = Math.floor(Math.random() * 7) - 3;

    b.innerHTML = numB;
    c.innerHTML = numC;
    func.innerHTML = "f(x) = " + numB + "x + (" + numC + ")";

    lineal.innerHTML = "-";
    afin.innerHTML = "-";
    constante.innerHTML = "-";
    sinFunc.innerHTML = "-";

    var subeOBaja = "b = 0";
    if (numB > 0) subeOBaja = "Sube";
    if (numB < 0) subeOBaja = "Baja";

    if (numB == 0 && numC == 0) {
        sinFunc.innerHTML = "f(x) = 0, no hay función";
    } else if (numB == 0) {
        constante.innerHTML = "Constante: f(x) = " + numC;
    } else if (numC == 0) {
        lineal.innerHTML = "Recta por (0, 0). " + subeOBaja;
    } else {
        afin.innerHTML = "No pasa por (0, 0), corta Y en (0, " + numC + "), mueve " + numC + " en Y. " + subeOBaja;
    }

    if (ggbApi != null) {
        ggbApi.deleteObject("f");
        ggbApi.evalCommand("f(x) = " + numB + "*x + " + numC);
    }
};

archivo.onchange = function () {
    nombreArchivo.innerHTML = archivo.value;
};