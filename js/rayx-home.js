import { makeRayxHUD } from './rayx-hud.js';
import * as THREE from 'three';
import { GLTFLoader } from '../assets/rayx/vendor/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from '../assets/rayx/vendor/examples/jsm/loaders/DRACOLoader.js';

const stage=document.getElementById('rayx-stage');
const canvas=stage.querySelector('canvas');
const status=stage.querySelector('p');

const scene=new THREE.Scene();
const camera=new THREE.PerspectiveCamera(36,1,.01,100);
const renderer=new THREE.WebGLRenderer({
    canvas,alpha:true,antialias:true,powerPreference:'high-performance'
});
renderer.setClearColor(0,0);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1,1.5));

const pivot=new THREE.Group();
scene.add(pivot);

const ink={value:new THREE.Color()};
function updateInk() {
    ink.value.set(document.documentElement.classList.contains('rayx-dark')
        ? 0xf5f5f3 : 0x111111);
}
updateInk();
window.addEventListener('rayx-theme',updateInk);

const material=new THREE.ShaderMaterial({
    uniforms:{ink},
    vertexShader:`
        varying vec3 n;
        varying vec3 v;
        void main(){
            vec4 p=modelViewMatrix*vec4(position,1.0);
            n=normalize(normalMatrix*normal);
            v=-p.xyz;
            gl_Position=projectionMatrix*p;
        }`,
    fragmentShader:`
        uniform vec3 ink;
        varying vec3 n;
        varying vec3 v;
        void main(){
            float rim=pow(1.0-abs(dot(normalize(n),normalize(v))),2.1);
            gl_FragColor=vec4(ink,0.022+0.38*rim);
        }`,
    transparent:true,
    depthWrite:false,
    side:THREE.DoubleSide
});

const draco=new DRACOLoader()
    .setDecoderPath(new URL('../assets/rayx/vendor/examples/jsm/libs/draco/gltf/',import.meta.url).href)
    .setWorkerLimit(2);

draco.preload();
const loader=new GLTFLoader().setDRACOLoader(draco);
const {scene:model}=await loader.loadAsync(
    new URL('../assets/rayx/MARINE_XRAY.glb',import.meta.url).href
);
draco.dispose();

const bounds=new THREE.Box3().setFromObject(model);
const center=bounds.getCenter(new THREE.Vector3());
const size=bounds.getSize(new THREE.Vector3()).length();

if(!size || !Number.isFinite(size))
    throw Error('Geometria non valida');

model.position.sub(center);

model.traverse(o=>{
    if(o.isMesh){
        o.material=material;
        if(!o.geometry.attributes.normal)
            o.geometry.computeVertexNormals();
    }
});

const unit=new THREE.Group();
unit.add(model);
unit.scale.setScalar(2.2/size);
pivot.add(unit);
const hud = makeRayxHUD(stage,pivot,camera,THREE);

function resize(){
    const w=stage.clientWidth,h=stage.clientHeight;
    if(!w||!h)return;
    renderer.setSize(w,h,false);
    camera.aspect=w/h;
    const f=THREE.MathUtils.degToRad(camera.fov*.5);
    camera.position.z=1.1/Math.sin(
        Math.min(f,Math.atan(Math.tan(f)*camera.aspect))*.97
    );
    camera.updateProjectionMatrix();
}

new ResizeObserver(resize).observe(stage);
resize();
status.hidden=true;

const moveHint=document.createElement('div');
moveHint.className='rayx-move-hint';

const movePill=document.createElement('div');
movePill.className='rayx-move-pill';
movePill.textContent='MOVE IT';

const moveCaption=document.createElement('div');
moveCaption.className='rayx-move-caption';
moveCaption.textContent='DRAG TO SWITCH THEME';

moveHint.append(movePill,moveCaption);
stage.append(moveHint);
canvas.tabIndex=0;

let dragging=false,pointer=-1,prev,startX=0,startY=0,themeChanged=false;
const axis=new THREE.Vector3(0,1,0);
const q=new THREE.Quaternion();

function track(e){
    const r=canvas.getBoundingClientRect();
    const d=Math.min(r.width,r.height)*.5;
    const x=(e.clientX-r.left-r.width/2)/d;
    const y=-(e.clientY-r.top-r.height/2)/d;
    const z2=1-x*x-y*y;
    return new THREE.Vector3(
        x,y,z2>0?Math.sqrt(z2):0
    ).normalize();
}

canvas.addEventListener('pointerdown',e=>{
    if(dragging||e.button!==0)return;
    dragging=true;
    pointer=e.pointerId;
    canvas.setPointerCapture(pointer);
    prev=track(e);
startX=e.clientX;
startY=e.clientY;
themeChanged=false;
});

canvas.addEventListener('pointermove',e=>{
    if(!dragging||e.pointerId!==pointer)return;
if(!themeChanged){
    if(Math.hypot(e.clientX-startX,e.clientY-startY)<7)return;
    themeChanged=true;
    window.rayxToggleTheme?.();
}
const next=track(e);
    q.setFromUnitVectors(prev,next);
    pivot.quaternion.premultiply(q).normalize();
    prev=next;
});

function release(e){
    if(e.pointerId===pointer){
        dragging=false;
        pointer=-1;
    }
}

canvas.addEventListener('pointerup',release);
canvas.addEventListener('pointercancel',release);
canvas.addEventListener('lostpointercapture',release);



let visible=true,last=performance.now();
new IntersectionObserver(([e])=>{
    visible=e.isIntersecting;
}).observe(stage);

const reduce=matchMedia('(prefers-reduced-motion: reduce)');

renderer.setAnimationLoop(t=>{
    const dt=Math.min(.05,Math.max(0,(t-last)/1000));
    last=t;
    if(!visible||document.hidden)return;
    if(!dragging&&!reduce.matches)
        pivot.rotateOnWorldAxis(axis,dt*.26);
    renderer.render(scene,camera);
    if (!stage.classList.contains('rayx-ready')) stage.classList.add('rayx-ready');
    hud.draw(t);
});