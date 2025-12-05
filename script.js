// Navegación entre secciones
const inicio=document.getElementById('inicio');
const juegos=document.getElementById('juegos');
const contacto=document.getElementById('contacto');

document.getElementById('link-inicio').addEventListener('click',()=>{
  inicio.classList.add('activo'); inicio.classList.remove('oculto');
  juegos.classList.add('oculto'); juegos.classList.remove('activo');
  contacto.classList.add('oculto'); contacto.classList.remove('activo');
});
document.getElementById('link-juegos').addEventListener('click',()=>{
  inicio.classList.add('oculto'); inicio.classList.remove('activo');
  juegos.classList.add('activo'); juegos.classList.remove('oculto');
  contacto.classList.add('oculto'); contacto.classList.remove('activo');
});
document.getElementById('link-contacto').addEventListener('click',()=>{
  inicio.classList.add('oculto'); inicio.classList.remove('activo');
  juegos.classList.add('oculto'); juegos.classList.remove('activo');
  contacto.classList.add('activo'); contacto.classList.remove('oculto');
});

// Modal juegos
const modal=document.getElementById('modal');
const modalNombre=document.getElementById('modal-nombre');
const modalImagen=document.getElementById('modal-imagen');
const modalDescripcion=document.getElementById('modal-descripcion');
const modalEspecificaciones=document.getElementById('modal-especificaciones');
const modalBoton=document.getElementById('modal-boton');
const cerrar=document.querySelector('.cerrar');

document.querySelectorAll('.ver-detalle').forEach(btn=>{
  btn.addEventListener('click',e=>{
    const juego=e.target.closest('.juego');
    modalNombre.textContent=juego.dataset.nombre;
    modalDescripcion.textContent=juego.dataset.descripcion;
    modalEspecificaciones.textContent=juego.dataset.especificaciones;
    modalImagen.src=juego.querySelector('img').src;
    if(juego.dataset.gratis==="true"){
      modalBoton.textContent="Descargar Gratis";
      modalBoton.href="https://drive.google.com/drive/folders/1nycmqZnLm2BjC6ubHHGYpyhzxp4JWFHy?usp=drive_link"; // Poner tu carpeta de Drive
    } else {
      modalBoton.textContent="Comprar";
      modalBoton.href="#"; // Link de compra
    }
    modal.style.display="flex";
  });
});

cerrar.addEventListener('click',()=>modal.style.display="none");
window.addEventListener('click',e=>{if(e.target==modal) modal.style.display="none";});
const canvas = document.getElementById('fondo');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particulas = [];
for (let i = 0; i < 120; i++) {
  particulas.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2 + 1,
    dx: (Math.random() - 0.5) * 1.5,
    dy: (Math.random() - 0.5) * 1.5
  });
}

function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Dibujar partículas
  particulas.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(230,57,70,0.7)";
    ctx.fill();

    // Conectar partículas cercanas
    particulas.forEach(p2 => {
      const dx = p.x - p2.x;
      const dy = p.y - p2.y;
      const distancia = Math.sqrt(dx*dx + dy*dy);
      if (distancia < 100) {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = "rgba(230,57,70,0.1)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    });

    // Mover partículas
    p.x += p.dx;
    p.y += p.dy;
    if (p.x > canvas.width || p.x < 0) p.dx *= -1;
    if (p.y > canvas.height || p.y < 0) p.dy *= -1;
  });

  requestAnimationFrame(animar);
}
animar();

window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
