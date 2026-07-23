const capaDestellos = document.getElementById('destellos');
const lienzo = document.getElementById('confetti');
const pincel = lienzo.getContext('2d');
const confeti = [];
const sonidoGlitter = new Audio(encodeURI('Glitter Sound Effect for Music or Editing - ASGARLI.mp3'));
sonidoGlitter.preload = 'auto';

for (let i = 0; i < 34; i++) {
  const brillo = document.createElement('i');
  brillo.className = 'destello';
  brillo.style.left = `${Math.random() * 100}%`;
  brillo.style.top = `${Math.random() * 100}%`;
  brillo.style.setProperty('--duracion', `${1.5 + Math.random() * 2.8}s`);
  brillo.style.setProperty('--retraso', `${-Math.random() * 3}s`);
  brillo.style.transform = `scale(${0.35 + Math.random() * 0.7})`;
  capaDestellos.appendChild(brillo);
}

function ajustarLienzo() {
  lienzo.width = innerWidth * devicePixelRatio;
  lienzo.height = innerHeight * devicePixelRatio;
  pincel.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}

function lanzarConfeti() {
  const colores = ['#f4a2a5', '#f8cf54', '#90a954', '#fff9dd', '#a8d6c2', '#e4a1d1'];
  for (let i = 0; i < 360; i++) confeti.push({ x: innerWidth / 2, y: innerHeight * .55, vx: (Math.random() - .5) * 16, vy: -4 - Math.random() * 13, s: 5 + Math.random() * 7, r: Math.random() * 6, giro: (Math.random() - .5) * .3, color: colores[i % colores.length] });
}

function animarConfeti() {
  pincel.clearRect(0, 0, innerWidth, innerHeight);
  for (let i = confeti.length - 1; i >= 0; i--) {
    const pieza = confeti[i];
    pieza.x += pieza.vx; pieza.y += pieza.vy; pieza.vy += .17; pieza.r += pieza.giro;
    pincel.save(); pincel.translate(pieza.x, pieza.y); pincel.rotate(pieza.r); pincel.fillStyle = pieza.color; pincel.fillRect(-pieza.s / 2, -pieza.s / 3, pieza.s, pieza.s * .66); pincel.restore();
    if (pieza.y > innerHeight + 20) confeti.splice(i, 1);
  }
  requestAnimationFrame(animarConfeti);
}

document.getElementById('iniciar').addEventListener('click', (evento) => {
  evento.preventDefault();
  const destino = evento.currentTarget.href;
  sonidoGlitter.currentTime = 0;
  sonidoGlitter.play().catch(() => {});
  lanzarConfeti();
  setTimeout(() => { window.location.href = destino; }, 700);
});
addEventListener('resize', ajustarLienzo);
ajustarLienzo();
animarConfeti();
