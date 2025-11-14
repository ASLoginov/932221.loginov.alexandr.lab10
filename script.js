const curtain = document.getElementById('curtain');
const stage   = document.getElementById('stage');
const sceneWrapper = document.getElementById('scene-wrapper');
const scene   = document.getElementById('scene');

function scaleScene() {
    const baseSize = 1000;
    const availableHeight = sceneWrapper.clientHeight;
    const targetSize = availableHeight * 0.9;
    const scale = targetSize / baseSize;
    scene.style.transform = `translate(-50%, -50%) scale(${scale})`;
}

window.addEventListener('load', scaleScene);
window.addEventListener('resize', scaleScene);

const lampZone   = document.getElementById('lamp-zone');
const lampSwitch = document.getElementById('lamp-switch');

curtain.addEventListener('click', () => {
    curtain.classList.add('raised');
});

let lightOn = false;

lampZone.addEventListener('mousedown', () => {
    lampSwitch.classList.add('pulled');
    lampZone.classList.add('pulled');
});

lampZone.addEventListener('mouseup', () => {
    lampSwitch.classList.remove('pulled');
    lampZone.classList.remove('pulled');
});

lampZone.addEventListener('mouseleave', () => {
    lampSwitch.classList.remove('pulled');
    lampZone.classList.remove('pulled');
});

lampZone.addEventListener('click', () => {
    lightOn = !lightOn;
    if (lightOn) stage.classList.add('light-on');
    else stage.classList.remove('light-on');
});

const rabbit = document.getElementById('rabbit');
const bird   = document.getElementById('bird');

rabbit.classList.add('visible');
bird.classList.add('hidden');

let currentAnimal = 'rabbit';
let animating = false;

function wait(ms){ return new Promise(r => setTimeout(r, ms)); }

async function rabbitToBird(){
    if(animating || currentAnimal !== 'rabbit') return;
    animating = true;

    rabbit.classList.add('behind-hat');
    rabbit.classList.add('down');
    await wait(500);

    rabbit.classList.add('hidden');
    rabbit.classList.remove('visible');

    bird.classList.add('visible');
    bird.classList.remove('hidden');
    bird.classList.add('behind-hat');
    bird.classList.add('down');

    await wait(20);
    bird.classList.remove('down');
    await wait(500);

    currentAnimal = 'bird';
    animating = false;
}

async function birdToRabbit(){
    if(animating || currentAnimal !== 'bird') return;
    animating = true;

    bird.classList.add('behind-hat');
    bird.classList.add('down');
    await wait(500);

    bird.classList.add('hidden');
    bird.classList.remove('visible');

    rabbit.classList.add('visible');
    rabbit.classList.remove('hidden');
    rabbit.classList.add('behind-hat');
    rabbit.classList.add('down');

    await wait(20);
    rabbit.classList.remove('down');
    await wait(500);

    currentAnimal = 'rabbit';
    animating = false;
}

rabbit.addEventListener('click', rabbitToBird);
bird.addEventListener('click', birdToRabbit);
