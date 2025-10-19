document.querySelectorAll('nav a').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    document.querySelector(a.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});
document.getElementById('bookingForm').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('responseMsg').textContent = '✅ Thank you! Your appointment is booked.';
  e.target.reset();
});
const canvas = document.getElementById('buildingCanvas');
const scene = new THREE.Scene();
scene.background = null;
const camera = new THREE.PerspectiveCamera(60, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
camera.position.set(0, 1, 3);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setSize(canvas.clientWidth, canvas.clientHeight);
renderer.setPixelRatio(window.devicePixelRatio);
const ambient = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambient);
const directional = new THREE.DirectionalLight(0xffffff, 0.8);
directional.position.set(5, 10, 7);
scene.add(directional);
const loader = new THREE.GLTFLoader();
loader.load(
  'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Models/main/2.0/Apartment/glTF-Binary/Apartment.glb',
  gltf => {
    const model = gltf.scene;
    model.scale.set(1.2, 1.2, 1.2);
    model.rotation.y = Math.PI / 4;
    scene.add(model);
    function animate() {
      requestAnimationFrame(animate);
      model.rotation.y += 0.003;
      renderer.render(scene, camera);
    }
    animate();
  },
  undefined,
  error => console.error('Model loading error:', error)
);
window.addEventListener('resize', () => {
  camera.aspect = canvas.clientWidth / canvas.clientHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
});
