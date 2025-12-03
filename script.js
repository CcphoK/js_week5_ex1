const generateButton = document.getElementById('generateButton');
const resetButton = document.getElementById('resetButton');
const spellArea = document.getElementById('spellArea');
const ingredientsList = document.getElementById('ingredientsList');
const magicEffects = document.getElementById('magicEffects');


const ingredients = Array.from(ingredientsList.children).map(li => li.textContent);


function getRandomColor() {
    const colors = [
        '#8a2be2', '#9370db', '#9932cc', '#ba55d3',
        '#00c3ff', '#1e90ff', '#4169e1', '#6a5acd'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}


function createMagicParticles() {
    for (let i = 0; i < 25; i++) {
        const particle = document.createElement('div');
        particle.classList.add('magic-particle');
        
       
        const posX = Math.random() * 100;
        const posY = Math.random() * 100;
        particle.style.left = `${posX}%`;
        particle.style.top = `${posY}%`;
        
       
        const color = Math.random() > 0.5 ? '#8a2be2' : '#00c3ff';
        particle.style.background = color;
        particle.style.boxShadow = `0 0 15px ${color}, 0 0 30px ${color === '#8a2be2' ? '#00c3ff' : '#8a2be2'}`;
        
       
        const size = 5 + Math.random() * 10;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        
        magicEffects.appendChild(particle);
        
        
        const duration = 1.5 + Math.random() * 2;
        const delay = Math.random() * 1;
        
        particle.style.animation = `
            floatUp ${duration}s ease-out ${delay}s forwards,
            fadeOut ${duration}s ease-in ${delay}s forwards
        `;
        
        
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, (duration + delay) * 1000);
    }
}


function displaySpellWithCountdown() {
    // Clear any existing content
    spellArea.innerHTML = '';
    spellArea.style.backgroundColor = '';
    spellArea.classList.remove('active');
    
   
    generateButton.disabled = true;
    
    let count = 3;
    
    
    const particleInterval = setInterval(createMagicParticles, 400);
    
    
    const countdownInterval = setInterval(() => {
        spellArea.innerHTML = `<div class="countdown">${count}</div>`;
        
        if (count === 0) {
            clearInterval(countdownInterval);
            clearInterval(particleInterval);
            
            l
            const randomIngredient = ingredients[Math.floor(Math.random() * ingredients.length)];
            const spellText = `Your spell: ${randomIngredient} Magic!`;
            
            
            const randomColor = getRandomColor();
            spellArea.style.backgroundColor = randomColor;
            spellArea.classList.add('active');
            
            
            for (let i = 0; i < 40; i++) {
                setTimeout(createMagicParticles, i * 50);
            }
            
            
            spellArea.innerHTML = `<div class="spell-text" style="color: ${randomColor}">${spellText}</div>`;
            
           
            generateButton.disabled = false;
        }
        
        count--;
    }, 1000);
}


generateButton.addEventListener('click', displaySpellWithCountdown);


resetButton.addEventListener('click', () => {
    spellArea.innerHTML = 'Your magical spell will appear here...';
    spellArea.style.backgroundColor = '';
    spellArea.classList.remove('active');
});


document.querySelectorAll('.floating-orb').forEach((orb, index) => {
    const randomY = Math.random() * 50 - 25;
    const randomX = Math.random() * 30 - 15;
    orb.style.animation = `float ${10 + index * 2}s ease-in-out infinite alternate`;
    
  
    const style = document.createElement('style');
    style.textContent = `
        @keyframes float-${index} {
            0% { transform: translateY(0) translateX(0); }
            100% { transform: translateY(${randomY}px) translateX(${randomX}px); }
        }
    `;
    document.head.appendChild(style);
    orb.style.animationName = `float-${index}`;
});