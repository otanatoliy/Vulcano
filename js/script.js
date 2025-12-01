const container = document.getElementById("volcano-container");

function createLavaBubble() {
  const bubble = document.createElement("div");
  bubble.classList.add("lava-bubble");

  
  const X_start = Math.random() * container.clientWidth;
  bubble.style.left = X_start + "px";

  
  const size = Math.floor(Math.random() * 15) + 5; // 5-20px
  bubble.style.width = size + "px";
  bubble.style.height = size + "px";

  
  let speed_up;
  if (size <= 8) speed_up = 2;
  else if (size <= 14) speed_up = 1.5;
  else speed_up = 1;


  const slope_direction = Math.random() < 0.5 ? -1 : 1;
  const slope_speed = 1;

  const amplitude = Math.random() * 5;

  
  bubble.dataset.Y = 0;
  bubble.dataset.X = X_start;

  container.appendChild(bubble);

  function animate() {
    let Y = parseFloat(bubble.dataset.Y);
    let X = parseFloat(bubble.dataset.X);

   
    if (Y < 150) { 
      Y += speed_up;
      X += Math.sin(Y / 10) * amplitude;
    } else {
      
      Y += slope_speed;
      X += slope_direction * slope_speed;
    }

    bubble.style.bottom = Y + "px";
    bubble.style.left = X + "px";

    bubble.dataset.Y = Y;
    bubble.dataset.X = X;

    
    if (Y > container.clientHeight) {
     
      let fade = 1;
      let shrink = 1;

      const fadeInterval = setInterval(() => {
        fade -= 0.05;
        shrink -= 0.05;
        bubble.style.opacity = fade;
        bubble.style.transform = `scale(${shrink})`;
        if (fade <= 0) {
          clearInterval(fadeInterval);
          bubble.remove();
          createLavaBubble(); 
        }
      }, 30);

      return;
    }

    requestAnimationFrame(animate);
  }

  animate();
}

// Главный цикл генерации пузырьков
for (let i = 0; i < 10; i++) {
  setTimeout(() => createLavaBubble(), i * 200); // старт с небольшой задержкой
}
