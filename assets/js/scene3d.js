import * as THREE from "https://esm.sh/three@0.160.0";
import { GLTFLoader } from "https://esm.sh/three@0.160.0/examples/jsm/loaders/GLTFLoader.js";
//Pour le métal
import { RoomEnvironment } from "https://esm.sh/three@0.160.0/examples/jsm/environments/RoomEnvironment.js";

let scene = null;
let camera = null;
let renderer = null;
let currentModel = null;
let container3D = null;

const Y_DEBUT = 0; // position de la canette en haut de page
const Y_FIN = -0.50; // position de la canette en bas de page
let progressionLissee = 0;

export function init3DScene() {
  container3D = document.getElementById("three-container");
  if (!container3D) {
    console.warn("Conteneur #three-container introuvable");
    return;
  }
  const width = container3D.clientWidth || 150;
  const height = container3D.clientHeight || 400;
  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  container3D.appendChild(renderer.domElement);
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
  camera.position.z = 1.3;
  camera.position.y = 0.5;
  //Pour le métal
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const ambientLight = new THREE.AmbientLight(0xffffff, 2.5);
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 0.7);
  directionalLight.position.set(40, 20, 10);
  scene.add(directionalLight);

  renderer.setAnimationLoop(animer);
  window.addEventListener("resize", redimensionner);
}

function animer() {
  if (currentModel) {
    const max = document.body.scrollHeight - window.innerHeight;
    const progression = max > 0 ? window.scrollY / max : 0;
    progressionLissee += (progression - progressionLissee) * 0.1;
    currentModel.position.y = THREE.MathUtils.lerp(Y_DEBUT, Y_FIN, progressionLissee);
  }
  renderer.render(scene, camera);
}

function redimensionner() {
  if (!container3D || !renderer || !camera) return;
  const width = container3D.clientWidth || 150;
  const height = container3D.clientHeight || 400;
  renderer.setSize(width, height);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
}

export function chargerModeleGLB(chemin) {
  if (!scene || !renderer) {
    console.error("La scène 3D n'est pas initialisée");
    return;
  }
  if (currentModel) {
    scene.remove(currentModel);
    currentModel = null;
  }

  const loader = new GLTFLoader();

  loader.load(
    chemin,
    (gltf) => {
      currentModel = gltf.scene;
      currentModel.rotation.set(
        THREE.MathUtils.degToRad(5), // X
        THREE.MathUtils.degToRad(93), // Y
        THREE.MathUtils.degToRad(-4), // Z
      );
      const box = new THREE.Box3().setFromObject(currentModel);
      const size = box.getSize(new THREE.Vector3());
      console.log(size);
      currentModel.scale.setScalar(6); //taille
      scene.add(currentModel);
      console.log("Modèle 3D chargé :", chemin);
      renderer.render(scene, camera);
    },
    (xhr) => {
      console.log(
        "Chargement du modèle :",
        Math.round((xhr.loaded / xhr.total) * 100) + "%",
      );
    },
    (error) => {
      console.error("Erreur lors du chargement du GLB :", error);
    },
  );
}