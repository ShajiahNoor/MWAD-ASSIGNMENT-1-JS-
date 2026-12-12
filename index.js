<<<<<<< HEAD
let result = document.getElementById("result");

let choice = prompt(
    "Select a season:\n1. Summer\n2. Winter\n3. Autumn\n4. Spring\n5. Windy\n6. Rainy\n\nType season name:"
).toLowerCase();

if (choice == "summer") {
    document.body.style.backgroundImage = "url('./assets/images/1a.jpg')";
    result.innerHTML = `
<div class="container">
    <div class="card">
     <div class="image">
        <img src="./assets/images/1b.jpg" alt="Summer Season">
     </div>

    <div class="content">
      <h1>It's Summer Season</h1>
        <p>
          • Soak in the golden sunshine, long bright days, and endless outdoor adventures.
           <br><br>
        • May this summer bring you refreshing moments, sweet memories, and pure joy.
        </p>            
    </div>

    </div>
</div>`;
    
}

else if (choice == "winter") {
    document.body.style.backgroundImage = "url('./assets/images/2a.jpg')";
    result.innerHTML = `
<div class="container">
    <div class="card">
     <div class="image">
        <img src="./assets/images/2b.jpg" alt="Winter Season">
     </div>

    <div class="content">
      <h1>It's Winter Season</h1>
        <p>
          • Embrace the crisp morning air, warm blankets, and the quiet magic of chilly nights.
           <br><br>
        • Wishing you a cozy season filled with hot drinks, peaceful vibes, and heartfelt warmth.
        </p>            
    </div>

    </div>
</div>`;
    
}

else if (choice == "autumn") {
    document.body.style.backgroundImage = "url('./assets/images/3a.jpg')";
    result.innerHTML = `
<div class="container">
    <div class="card">
     <div class="image">
        <img src="./assets/images/3b.jpg" alt="Autumn Season">
     </div>

    <div class="content">
      <h1>It's Autumn Season</h1>
        <p>
          • Watch the world turn into a masterpiece of golden, amber, and crimson falling leaves.
           <br><br>
        • May this season of change bring calm to your soul and gratitude to your heart.
        </p>            
    </div>

    </div>
</div>`;
    
}

else if (choice == "spring") {
    document.body.style.backgroundImage = "url('./assets/images/4a.jpg')";
    result.innerHTML = `
<div class="container">
    <div class="card">
     <div class="image">
        <img src="./assets/images/4b.jpg" alt="Spring Season">
     </div>

    <div class="content">
      <h1>It's Spring Season</h1>
        <p>
          • Celebrate the magic of blooming flowers, vibrant colors, and nature coming back to life.
           <br><br>
        • May this season bring fresh beginnings, renewed hope, and endless happiness.
        </p>            
    </div>

    </div>
</div>`;
    
}

else if (choice == "windy") {
    document.body.style.backgroundImage = "url('./assets/images/5a.jpg')";
    result.innerHTML = `
<div class="container">
    <div class="card">
     <div class="image">
        <img src="./assets/images/5b.jpg" alt="Windy Season">
     </div>

    <div class="content">
      <h1>It's Windy Season</h1>
        <p>
        • Feel the cool, refreshing breeze carrying away stress and filling the air with energy.
           <br><br>
        • Let the gentle winds guide you toward new adventures, freedom, and inner peace.
        </p>            
    </div>

    </div>
</div>`;
}
    
else if (choice == "rainy") {
    document.body.style.backgroundImage = "url('./assets/images/6a.jpg')";
    result.innerHTML = `
<div class="container">
    <div class="card">
     <div class="image">
        <img src="./assets/images/6b.jpg" alt="Rainy Season">
     </div>

    <div class="content">
      <h1>It's Rainy Season</h1>
        <p>
        • Listen to the soothing rhythm of raindrops washing the world clean and fresh.
           <br><br>
        • May every drop of rain bring peace to your mind and wash away all your worries.
        </p>            
    </div>

    </div>
</div>`;
    
}



else {
    alert("Please select a valid season");
}
=======
let result = document.getElementById("result");

let choice = prompt(
    "Select a season:\n1. Summer\n2. Winter\n3. Autumn\n4. Spring\n5. Windy\n6. Rainy\n\nType season name:"
).toLowerCase();

if (choice == "summer") {
    document.body.style.backgroundImage = "url('./assets/images/1a.jpg')";
    result.innerHTML = `
<div class="container">
    <div class="card">
     <div class="image">
        <img src="./assets/images/1b.jpg" alt="Summer Season">
     </div>

    <div class="content">
      <h1>It's Summer Season</h1>
        <p>
          • Soak in the golden sunshine, long bright days, and endless outdoor adventures.
           <br><br>
        • May this summer bring you refreshing moments, sweet memories, and pure joy.
        </p>            
    </div>

    </div>
</div>`;
    
}

else if (choice == "winter") {
    document.body.style.backgroundImage = "url('./assets/images/2a.jpg')";
    result.innerHTML = `
<div class="container">
    <div class="card">
     <div class="image">
        <img src="./assets/images/2b.jpg" alt="Winter Season">
     </div>

    <div class="content">
      <h1>It's Winter Season</h1>
        <p>
          • Embrace the crisp morning air, warm blankets, and the quiet magic of chilly nights.
           <br><br>
        • Wishing you a cozy season filled with hot drinks, peaceful vibes, and heartfelt warmth.
        </p>            
    </div>

    </div>
</div>`;
    
}

else if (choice == "autumn") {
    document.body.style.backgroundImage = "url('./assets/images/3a.jpg')";
    result.innerHTML = `
<div class="container">
    <div class="card">
     <div class="image">
        <img src="./assets/images/3b.jpg" alt="Autumn Season">
     </div>

    <div class="content">
      <h1>It's Autumn Season</h1>
        <p>
          • Watch the world turn into a masterpiece of golden, amber, and crimson falling leaves.
           <br><br>
        • May this season of change bring calm to your soul and gratitude to your heart.
        </p>            
    </div>

    </div>
</div>`;
    
}

else if (choice == "spring") {
    document.body.style.backgroundImage = "url('./assets/images/4a.jpg')";
    result.innerHTML = `
<div class="container">
    <div class="card">
     <div class="image">
        <img src="./assets/images/4b.jpg" alt="Spring Season">
     </div>

    <div class="content">
      <h1>It's Spring Season</h1>
        <p>
          • Celebrate the magic of blooming flowers, vibrant colors, and nature coming back to life.
           <br><br>
        • May this season bring fresh beginnings, renewed hope, and endless happiness.
        </p>            
    </div>

    </div>
</div>`;
    
}

else if (choice == "windy") {
    document.body.style.backgroundImage = "url('./assets/images/5a.jpg')";
    result.innerHTML = `
<div class="container">
    <div class="card">
     <div class="image">
        <img src="./assets/images/5b.jpg" alt="Windy Season">
     </div>

    <div class="content">
      <h1>It's Windy Season</h1>
        <p>
        • Feel the cool, refreshing breeze carrying away stress and filling the air with energy.
           <br><br>
        • Let the gentle winds guide you toward new adventures, freedom, and inner peace.
        </p>            
    </div>

    </div>
</div>`;
}
    
else if (choice == "rainy") {
    document.body.style.backgroundImage = "url('./assets/images/6a.jpg')";
    result.innerHTML = `
<div class="container">
    <div class="card">
     <div class="image">
        <img src="./assets/images/6b.jpg" alt="Rainy Season">
     </div>

    <div class="content">
      <h1>It's Rainy Season</h1>
        <p>
        • Listen to the soothing rhythm of raindrops washing the world clean and fresh.
           <br><br>
        • May every drop of rain bring peace to your mind and wash away all your worries.
        </p>            
    </div>

    </div>
</div>`;
    
}



else {
    alert("Please select a valid season");
}
>>>>>>> fd8d8d465dcee449a200ae9ac600b09edfbd1bff
