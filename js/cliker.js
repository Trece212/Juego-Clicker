let numero = 0;

const contador = document.querySelector("#contador");
const aumentar = document.querySelector("#aumentar");
const volver = document.querySelector("#volver");
const logros = document.querySelector("#logros");

contador.textContent = `${numero}`;

aumentar.addEventListener("click", contarClicks);
volver.addEventListener("click", volverEmpezar);

function contarClicks(e) {
  e.preventDefault();
  contador.textContent = `${(numero += 1)}`;
  insertarLogros();
}

function volverEmpezar(e) {
  e.preventDefault();
  contador.textContent = `${(numero = 0)}`;
  while (logros.firstChild) {
    logros.removeChild(logros.firstChild);
  }
}

function crearLogro(texto, numero1, color) {
  const logro = document.createElement("p");
  logro.textContent = `¡LOGRO DESBLOQUEADO! ${numero1} Clicks:  ${texto}`;
  logro.style.color = `${color}`;
  logros.appendChild(logro);
}

function insertarLogros() {
  switch (numero) {
    case 100:
      crearLogro("-AFICIONADO-", 100, "green");
      break;
    case 1000:
      crearLogro("-ENTUCIASTA-", 1000, "orange");
      break;
    case 10000:
      crearLogro("-OBSESIVO-", 10000, "red");
      break;
    case 100000:
      crearLogro("-DEMENTE-", 100000, "purple");
      break;
  }
}
