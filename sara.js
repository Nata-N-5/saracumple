import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';


const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
renderer.setAnimationLoop( animate );
document.body.appendChild( renderer.domElement );
const controls = new OrbitControls( camera, renderer.domElement );

const manager = new THREE.LoadingManager();

const light = new THREE.AmbientLight( 0xffffff ); // soft white light
scene.add( light );

///////////////CUBEMAP PARA QUE REA REFLECTIVO XD
const path = '/espacio/';
				const format = '.png';
				const urls = [
					path + 'px' + format, path + 'nx' + format,
					path + 'py' + format, path + 'ny' + format,
					path + 'pz' + format, path + 'nz' + format
				];

				const reflectionCube = new THREE.CubeTextureLoader().load( urls );
				const refractionCube = new THREE.CubeTextureLoader().load( urls );
				refractionCube.mapping = THREE.CubeRefractionMapping;
                scene.background = reflectionCube;


//////////TEXTURAS///////////////////




const gltfLoader = new GLTFLoader();
const turtles = [];
const sonidoCelebracion = new Audio(encodeURI('Children Yay Sound Effect (HD) - Joe The Sound Effect Maker.mp3'));
sonidoCelebracion.preload = 'auto';
const musicaEscena = new Audio(encodeURI('Keyboard Cat! - THE ORIGINAL! - Keyboard Cat!.mp3'));
musicaEscena.loop = true;
musicaEscena.preload = 'auto';
musicaEscena.play().catch(() => {});


//Cargar el modelo GLB

gltfLoader.load('ballons_new.glb', function (gltf) {
    const model = gltf.scene;
    model.scale.set(3, 3, 3);
    model.position.set(-20, -3, 0);
   // model.rotation.y=Math.PI/2;
    
    scene.add(model); // Agregar solo una vez
}, undefined, function (error) {
    console.error('Error al cargar el modelo:', error);
});

gltfLoader.load('ballons_new.glb', function (gltf) {
    const model = gltf.scene;
    model.scale.set(3, 3, 3);
    model.position.set(20, -3, 0);
   // model.rotation.y=Math.PI/2;
    
    scene.add(model); // Agregar solo una vez
}, undefined, function (error) {
    console.error('Error al cargar el modelo:', error);
});


gltfLoader.load('turtle.glb', function (gltf) {
    const model = gltf.scene;
    model.scale.set(9, 9, 9);
    model.position.set(20, -3, 8);
   model.rotation.y=74.5;
    turtles.push(model);
    scene.add(model); // Agregar solo una vez
}, undefined, function (error) {
    console.error('Error al cargar el modelo:', error);
});

gltfLoader.load('turtle.glb', function (gltf) {
    const model = gltf.scene;
    model.scale.set(9, 9, 9);
    model.position.set(-20, -3, 8);
   model.rotation.y=-74.5;
    turtles.push(model);
    scene.add(model); // Agregar solo una vez
}, undefined, function (error) {
    console.error('Error al cargar el modelo:', error);
});

gltfLoader.load('birthday_cake.glb', function (gltf) {
    const model = gltf.scene;
    model.scale.set(0.1, 0.1, 0.1);
    model.position.set(0, 0, 0);
  // model.rotation.y=Math.PI/2;
  model.rotation.x=110;
  model.rotation.z=110;
  model.rotation.y=-40;
    
    scene.add(model); // Agregar solo una vez
}, undefined, function (error) {
    console.error('Error al cargar el modelo:', error);
});

///////////GEOMETRIA////////////

const geometry = new THREE.CylinderGeometry(0.8, 0.8, 7, 64);

const cylinderMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff
});

const cylinder = new THREE.Mesh(geometry, cylinderMaterial);

// Posición
cylinder.position.set(0,15, 0);

scene.add(cylinder);

const geometry2 = new THREE.CylinderGeometry(0.1, 0.1, 3, 64);

const material2 = new THREE.MeshStandardMaterial({
    color: 0x000000
});

const cylinder2 = new THREE.Mesh(geometry2, material2);


// Partículas de la llama
const particleCount = 320;
const fireGeometry = new THREE.BufferGeometry();
const firePositions = new Float32Array(particleCount * 3);
const fireColors = new Float32Array(particleCount * 3);
const velocities = new Float32Array(particleCount);
const fireColor = new THREE.Color();

function resetParticle(index, startAtBottom = false) {
    const radius = Math.sqrt(Math.random()) * 0.22;
    const angle = Math.random() * Math.PI * 2;
    const height = startAtBottom ? Math.random() * 0.18 : 0;

    firePositions[index * 3] = Math.cos(angle) * radius;
    firePositions[index * 3 + 1] = height;
    firePositions[index * 3 + 2] = Math.sin(angle) * radius;
    velocities[index] = 0.012 + Math.random() * 0.018;

    fireColor.setHSL(0.035 + Math.random() * 0.075, 1, 0.5 + Math.random() * 0.18);
    fireColors[index * 3] = fireColor.r;
    fireColors[index * 3 + 1] = fireColor.g;
    fireColors[index * 3 + 2] = fireColor.b;
}

for (let i = 0; i < particleCount; i++) resetParticle(i, true);

fireGeometry.setAttribute('position', new THREE.BufferAttribute(firePositions, 3));
fireGeometry.setAttribute('color', new THREE.BufferAttribute(fireColors, 3));

const glowTexture = new THREE.TextureLoader().load('texturas/flash-light-effect-free-png.png');
const fireMaterial = new THREE.PointsMaterial({
    map: glowTexture,
    vertexColors: true,
    size: 0.28,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.82,
    depthWrite: false,
    blending: THREE.AdditiveBlending
});

const fire = new THREE.Points(fireGeometry, fireMaterial);

// La mecha llega hasta y = 19.5; la llama empieza justo encima.
fire.position.set(0, 19.45, 0);

scene.add(fire);

let velaApagada = false;
let inicioHumo = 0;

function resetSmokeParticle(index) {
    const offset = index * 3;
    firePositions[offset] = (Math.random() - 0.5) * 0.18;
    firePositions[offset + 1] = 0;
    firePositions[offset + 2] = (Math.random() - 0.5) * 0.18;
    velocities[index] = 0.004 + Math.random() * 0.008;
}

const confettiCanvas = document.getElementById('confetti');
const confettiContext = confettiCanvas.getContext('2d');
const confetti = [];

function resizeConfetti() {
    confettiCanvas.width = window.innerWidth * devicePixelRatio;
    confettiCanvas.height = window.innerHeight * devicePixelRatio;
    confettiContext.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}

function lanzarConfeti() {
    const colores = ['#ff477e', '#ffd166', '#06d6a0', '#4cc9f0', '#a855f7', '#ffffff'];
    for (let i = 0; i < 480; i++) {
        confetti.push({
            x: window.innerWidth / 2 + (Math.random() - 0.5) * 120,
            y: window.innerHeight * 0.35 + (Math.random() - 0.5) * 50,
            vx: (Math.random() - 0.5) * 15,
            vy: -4 - Math.random() * 13,
            size: 5 + Math.random() * 8,
            rotation: Math.random() * Math.PI,
            spin: (Math.random() - 0.5) * 0.28,
            color: colores[Math.floor(Math.random() * colores.length)]
        });
    }
}

function animarConfeti() {
    confettiContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
    for (let i = confetti.length - 1; i >= 0; i--) {
        const pieza = confetti[i];
        pieza.x += pieza.vx;
        pieza.y += pieza.vy;
        pieza.vy += 0.18;
        pieza.vx *= 0.995;
        pieza.rotation += pieza.spin;

        confettiContext.save();
        confettiContext.translate(pieza.x, pieza.y);
        confettiContext.rotate(pieza.rotation);
        confettiContext.fillStyle = pieza.color;
        confettiContext.fillRect(-pieza.size / 2, -pieza.size / 3, pieza.size, pieza.size * 0.66);
        confettiContext.restore();

        if (pieza.y > window.innerHeight + 24) confetti.splice(i, 1);
    }
}

function mostrarDestellosFinales() {
    const contenedor = document.getElementById('destellos-final');
    for (let i = 0; i < 28; i++) {
        const destello = document.createElement('i');
        destello.className = 'destello-final';
        destello.style.left = `${5 + Math.random() * 90}%`;
        destello.style.top = `${8 + Math.random() * 82}%`;
        destello.style.setProperty('--duracion', `${1.3 + Math.random() * 2.5}s`);
        destello.style.setProperty('--retraso', `${-Math.random() * 2.5}s`);
        contenedor.appendChild(destello);
    }
}

document.getElementById('soplar').addEventListener('click', () => {
    if (velaApagada) return;
    velaApagada = true;
    musicaEscena.pause();
    musicaEscena.currentTime = 0;
    sonidoCelebracion.currentTime = 0;
    sonidoCelebracion.play().catch(() => {});
    inicioHumo = performance.now();
    fireMaterial.blending = THREE.NormalBlending;
    fireMaterial.opacity = 0.55;
    fireMaterial.size = 0.42;

    for (let i = 0; i < particleCount; i++) {
        resetSmokeParticle(i);
        const offset = i * 3;
        const gris = 0.28 + Math.random() * 0.35;
        fireColors[offset] = gris;
        fireColors[offset + 1] = gris;
        fireColors[offset + 2] = gris;
    }
    fireGeometry.attributes.color.needsUpdate = true;
    document.getElementById('soplar').style.display = 'none';
    document.getElementById('feliz').classList.add('visible');
    mostrarDestellosFinales();
    lanzarConfeti();
});

resizeConfetti();
window.addEventListener('resize', resizeConfetti);

// Posición
cylinder2.position.set(0,18, 0);

scene.add(cylinder2);


camera.position.z = 15;
camera.position.y = 10;
 ////////////////TEXTURA //////////////////
 const texturePisoColor = new THREE.TextureLoader().load('texturas/pisow.png' ); 

 ////////////// MATERIALES////////////
 const materialPiso = new THREE.MeshPhongMaterial( { color: 0xffffff,map:texturePisoColor} );
 const materialEsfera = new THREE.MeshPhongMaterial( { color: 0xffffff,map:texturePisoColor} );

 ///////////////GEOMETRIA////////////  
 const geometryPiso = new THREE.BoxGeometry( 90, 0.2, 90 ); 
 const Piso = new THREE.Mesh( geometryPiso, materialPiso ); 
 Piso.receiveShadow = true; //default true pq recibe la sombra xd
 Piso.position.y=-3;
 scene.add( Piso );


function animate() {

	renderer.render( scene, camera );
    if (velaApagada) {
        turtles.forEach((turtle) => {
            turtle.rotation.y += 0.012;
        });
    }
    const positions = fire.geometry.attributes.position.array;

for (let i = 0; i < particleCount; i++) {

    positions[i * 3 + 1] += velocities[i];

    // Pequeño movimiento lateral
    positions[i * 3] += (Math.random() - 0.5) * 0.002;
    positions[i * 3 + 2] += (Math.random() - 0.5) * 0.002;

    // Reiniciar cuando sube demasiado
    if (!velaApagada && positions[i * 3 + 1] > 1.25) {
        resetParticle(i);
    }

    if (velaApagada && positions[i * 3 + 1] > 3) {
        resetSmokeParticle(i);
    }
}

fire.geometry.attributes.position.needsUpdate = true;

if (velaApagada) {
    const tiempoHumo = (performance.now() - inicioHumo) / 1000;
    fireMaterial.opacity = Math.max(0, 0.55 - tiempoHumo * 0.12);
    if (tiempoHumo > 4.5) fire.visible = false;
}

animarConfeti();

}
