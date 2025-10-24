let scene, camera, renderer;
let basket;
let donuts = [];
let score = 0;
let timeLeft = 30;
let gameRunning = true;
let mouseX = 0;

const donutSpawnRate = 0.8;
let lastDonutSpawn = 0;

function init() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x87CEEB);
    
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 15;
    camera.position.y = 0;
    
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.body.appendChild(renderer.domElement);
    
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(5, 10, 5);
    scene.add(directionalLight);
    
    createBasket();
    
    window.addEventListener('resize', onWindowResize);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('touchmove', onTouchMove);
    
    startTimer();
    animate();
}

function createBasket() {
    const basketGroup = new THREE.Group();
    
    const basketGeometry = new THREE.CylinderGeometry(1.5, 1.2, 1, 32, 1, true);
    const basketMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x8B4513,
        side: THREE.DoubleSide
    });
    const basketMesh = new THREE.Mesh(basketGeometry, basketMaterial);
    basketMesh.rotation.x = Math.PI;
    
    const bottomGeometry = new THREE.CircleGeometry(1.2, 32);
    const bottomMaterial = new THREE.MeshPhongMaterial({ color: 0x654321 });
    const bottom = new THREE.Mesh(bottomGeometry, bottomMaterial);
    bottom.rotation.x = -Math.PI / 2;
    bottom.position.y = -0.5;
    
    basketGroup.add(basketMesh);
    basketGroup.add(bottom);
    basketGroup.position.y = -6;
    basketGroup.position.z = 0;
    
    basket = basketGroup;
    scene.add(basket);
}

function createDonut() {
    const donutGroup = new THREE.Group();
    
    const torusGeometry = new THREE.TorusGeometry(0.5, 0.25, 16, 32);
    const torusMaterial = new THREE.MeshPhongMaterial({ color: 0xFFDB58 });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    
    const frostingGeometry = new THREE.TorusGeometry(0.5, 0.28, 16, 32);
    const frostingColors = [0xFF69B4, 0xFFC0CB, 0xFFB6C1, 0xFF1493, 0xC71585];
    const frostingColor = frostingColors[Math.floor(Math.random() * frostingColors.length)];
    const frostingMaterial = new THREE.MeshPhongMaterial({ color: frostingColor });
    const frosting = new THREE.Mesh(frostingGeometry, frostingMaterial);
    frosting.position.y = 0.1;
    frosting.scale.set(1, 0.6, 1);
    
    const sprinkleGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.15, 8);
    const sprinkleMaterial = new THREE.MeshPhongMaterial({ color: 0xff0000 });
    
    for (let i = 0; i < 15; i++) {
        const sprinkle = new THREE.Mesh(sprinkleGeometry, 
            new THREE.MeshPhongMaterial({ 
                color: Math.random() * 0xffffff 
            })
        );
        const angle = Math.random() * Math.PI * 2;
        const radius = 0.3 + Math.random() * 0.3;
        sprinkle.position.x = Math.cos(angle) * radius;
        sprinkle.position.z = Math.sin(angle) * radius;
        sprinkle.position.y = 0.15;
        sprinkle.rotation.x = Math.random() * Math.PI;
        sprinkle.rotation.z = Math.random() * Math.PI;
        frosting.add(sprinkle);
    }
    
    donutGroup.add(torus);
    donutGroup.add(frosting);
    
    donutGroup.position.x = (Math.random() - 0.5) * 16;
    donutGroup.position.y = 10;
    donutGroup.position.z = 0;
    
    donutGroup.rotation.x = Math.random() * Math.PI;
    donutGroup.userData.rotationSpeed = (Math.random() - 0.5) * 0.1;
    donutGroup.userData.fallSpeed = 0.05 + Math.random() * 0.03;
    
    donuts.push(donutGroup);
    scene.add(donutGroup);
}

function onMouseMove(event) {
    mouseX = (event.clientX / window.innerWidth) * 2 - 1;
}

function onTouchMove(event) {
    event.preventDefault();
    if (event.touches.length > 0) {
        mouseX = (event.touches[0].clientX / window.innerWidth) * 2 - 1;
    }
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function checkCollision(donut) {
    const donutPos = donut.position;
    const basketPos = basket.position;
    
    const distance = Math.sqrt(
        Math.pow(donutPos.x - basketPos.x, 2) + 
        Math.pow(donutPos.y - basketPos.y, 2)
    );
    
    if (donutPos.y <= basketPos.y + 0.5 && donutPos.y >= basketPos.y - 0.5) {
        if (distance < 1.5) {
            return true;
        }
    }
    return false;
}

function updateScore() {
    score++;
    document.getElementById('score').textContent = `Score: ${score}`;
}

function startTimer() {
    const timerInterval = setInterval(() => {
        if (!gameRunning) {
            clearInterval(timerInterval);
            return;
        }
        
        timeLeft--;
        document.getElementById('timer').textContent = `Time: ${timeLeft}s`;
        
        if (timeLeft <= 0) {
            endGame();
            clearInterval(timerInterval);
        }
    }, 1000);
}

function endGame() {
    gameRunning = false;
    document.getElementById('final-score').textContent = `You collected ${score} donuts!`;
    document.getElementById('game-over').classList.remove('hidden');
}

function animate() {
    requestAnimationFrame(animate);
    
    if (!gameRunning) return;
    
    basket.position.x = mouseX * 8;
    basket.position.x = Math.max(-8, Math.min(8, basket.position.x));
    
    const currentTime = Date.now() / 1000;
    if (currentTime - lastDonutSpawn > donutSpawnRate) {
        createDonut();
        lastDonutSpawn = currentTime;
    }
    
    for (let i = donuts.length - 1; i >= 0; i--) {
        const donut = donuts[i];
        donut.position.y -= donut.userData.fallSpeed;
        donut.rotation.y += donut.userData.rotationSpeed;
        donut.rotation.x += donut.userData.rotationSpeed * 0.5;
        
        if (checkCollision(donut)) {
            scene.remove(donut);
            donuts.splice(i, 1);
            updateScore();
        } else if (donut.position.y < -10) {
            scene.remove(donut);
            donuts.splice(i, 1);
        }
    }
    
    renderer.render(scene, camera);
}

init();
