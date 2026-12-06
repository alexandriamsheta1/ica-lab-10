<b id="order-count">0</b>

const button = document.querySelector("#add-btn");
 const heading = document.querySelector("h2");

 // EVERY element that matches, as a list
 const orders = document.querySelectorAll("li");
 console.log(orders.length); // how many
 console.log(orders[0]); // the first one

 // type handler
 button.addEventListener("click", function () {
 console.log("Clicked!");
 });

 const input = document.querySelector("#order-input");
 input.addEventListener("input", function () {
 console.log("Typed something");
 });

 // Replace the text inside the tag
 heading.textContent = "Today's orders";

 // Set one CSS property
 heading.style.color = "crimson";

 // Add the class if missing, remove it if there
 heading.classList.toggle("delivered");


  const photo = document.querySelector("img");

 // async: this function may wait
 button.addEventListener("click", async function () {
 // Wait for the answer
 const response = await fetch(
 "https://www.themealdb.com/api/json/v1/1/random.php"
 );
 // Wait again, to read its JSON
 const data = await response.json();

 // data is now a JavaScript object
 const meal = data.meals[0];
 console.log(meal.strMeal); // "Aussie Burgers"
 photo.src = meal.strMealThumb; // shows the photo
 });
