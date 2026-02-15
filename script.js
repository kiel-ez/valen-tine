const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const letterDiv = document.getElementById("letter");
const subText = document.getElementById("sub-text");
const buttonsDiv = document.querySelector(".buttons");
const mainText = document.getElementById("main-text");
const overlay = document.getElementById("overlay");
const audio = document.getElementById("bg-music");

// --- 1. CLICK TO ENTER & MUSIC LOGIC ---
overlay.addEventListener("click", () => {
    // Hide the overlay
    overlay.style.opacity = "0";
    setTimeout(() => {
        overlay.style.display = "none";
    }, 500);

    // Play Music
    audio.volume = 0.005;
    audio.play().catch(error => {
        console.log("Music play failed:", error);
    });
});


// --- 2. RUNAWAY BUTTON LOGIC ---
function moveButton() {
    // 1. Get window size
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;

    // 2. Get button size
    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    // 3. SUPER SAFE PADDING
    // We increase this to 80px so even if it spins, corners don't hit the edge.
    const padding = 80; 

    // 4. Calculate safe area
    const maxLeft = windowWidth - btnWidth - padding;
    const maxTop = windowHeight - btnHeight - padding;

    // 5. Generate random position
    const randomX = Math.floor(Math.random() * (maxLeft - padding)) + padding;
    const randomY = Math.floor(Math.random() * (maxTop - padding)) + padding;

    // 6. Random Rotation (-45 to +45 degrees)
    const randomAngle = Math.floor(Math.random() * 90) - 45;

    // 7. FORCE FIX: Switch to 'fixed' so it moves relative to the screen, not the div
    noBtn.style.position = "fixed"; 
    
    // 8. Apply new coordinates
    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
    
    // 9. Apply the spin
    noBtn.style.transform = `rotate(${randomAngle}deg)`;
}

// --- RUNAWAY TRIGGER ---

// 1. Desktop: Run away when mouse gets close (Hover)
noBtn.addEventListener("mouseover", moveButton);

// 2. Mobile: Run away the INSTANT a finger touches it
noBtn.addEventListener("touchstart", function(e) {
    e.preventDefault(); // This stops the "click" from happening (no highlighting)
    moveButton();       // Teleport immediately
});

// 3. Fallback: Run away if they somehow manage to click/tap it
noBtn.addEventListener("click", moveButton);


// --- 3. YES BUTTON REVEAL ---
yesBtn.addEventListener("click", () => {
    subText.style.display = "none";
    buttonsDiv.style.display = "none";
    
    letterDiv.classList.remove("hidden");
    letterDiv.classList.add("pop-up");
    
    mainText.innerText = "Zeke's Letter";

    // Speed up the rain
    clearInterval(fallingInterval);
    fallingInterval = setInterval(createFallingItem, 100);
});


// --- 4. FALLING PEONIES LOGIC ---
function createFallingItem() {
    const peony = document.createElement('img');
    peony.src = "peony.png"; // MAKE SURE THIS MATCHES YOUR FILE NAME!
    peony.classList.add('falling-img');
    
    peony.style.left = Math.random() * 100 + "vw";
    
    const duration = Math.random() * 5 + 3; 
    peony.style.animationDuration = duration + "s";
    
    document.body.appendChild(peony);

    setTimeout(() => {
        peony.remove();
    }, duration * 1000);
}

// Start rain every 300ms
let fallingInterval = setInterval(createFallingItem, 300);

