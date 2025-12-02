
function toggleMenu() {
    document.getElementById("sideMenu").classList.toggle("open");
}

function closeMenu() {
    document.getElementById("sideMenu").classList.remove("open");
}


async function getHomeMeals() {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=`);
    let data = await res.json();
    displayMeals(data.meals.slice(0, 20));
}
getHomeMeals();

function displayMeals(meals) {
    let container = "";
    for (let meal of meals) {
        container += `
        <div class="meal" onclick="getMealDetails('${meal.idMeal}')">
            <div class="meal-img">
                <img src="${meal.strMealThumb}">
                <div class="meal-overlay">
                    <h3>${meal.strMeal}</h3>
                </div>
            </div>
        </div>`;
    }
    document.getElementById("content").innerHTML = `<div class="meals">${container}</div>`;
}


function showSearch() {
    closeMenu();
    document.getElementById("content").innerHTML = `
        <input type="text" placeholder="Search by name" onkeyup="searchByName(this.value)">
        <input type="text" maxlength="1" placeholder="Search by first letter" onkeyup="searchByFirstLetter(this.value)">
    `;
}

async function searchByName(name) {
    if (!name) return;
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`);
    let data = await res.json();
    displayMeals(data.meals || []);
}

async function searchByFirstLetter(letter) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
    let data = await res.json();
    displayMeals(data.meals || []);
}


async function getCategories() {
    closeMenu();
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
    let data = await res.json();
    let container = "";

    data.categories.forEach(c => {
        container += `
        <div class="meal" onclick="getCategoryMeals('${c.strCategory}')">
            <div class="meal-img">
                <img src="${c.strCategoryThumb}">
                <div class="meal-overlay">
                    <h3>${c.strCategory}</h3>
                </div>
            </div>
        </div>`;
    });

    document.getElementById("content").innerHTML = `<div class="meals">${container}</div>`;
}

async function getCategoryMeals(cat) {
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${cat}`);
    let data = await res.json();
    displayMeals(data.meals.slice(0, 20));
}


async function getAreas() {
    closeMenu();
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);
    let data = await res.json();

    let output = "";
    data.meals.forEach(a => {
        output += `
            <div class="area-box" onclick="getAreaMeals('${a.strArea}')">
                <h3>${a.strArea}</h3>
            </div>
        `;
    });

    document.getElementById("content").innerHTML = `<div class="areas-grid">${output}</div>`;
}

async function getAreaMeals(area) {
    closeMenu();
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
    let data = await res.json();
    displayMeals(data.meals.slice(0, 20));
}


async function getIngredients() {
    closeMenu();
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);
    let data = await res.json();

    let ingList = data.meals.slice(0, 20);
    let container = "";

    ingList.forEach(item => {
        container += `
            <div class="ingredient-box" onclick="getIngredientMeals('${item.strIngredient}')">
                <i class="fa-solid fa-drumstick-bite ingredient-icon"></i>
                <h3>${item.strIngredient}</h3>
                <p class="ingredient-description">${item.strDescription ? item.strDescription.slice(0, 150) + "..." : "No description available."}</p>
            </div>
        `;
    });

    document.getElementById("content").innerHTML = `
        <div class="ingredients-grid">
            ${container}
        </div>
    `;
}

async function getIngredientMeals(ing) {
    closeMenu();
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ing}`);
    let data = await res.json();
    displayMeals(data.meals.slice(0, 20));
}


async function getMealDetails(id) {
    closeMenu();
    let res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
    let data = await res.json();
    let m = data.meals[0];

    let tags = m.strTags?.split(",") || [];

    let list = "";
    for (let i = 1; i <= 20; i++) {
        let ing = m[`strIngredient${i}`];
        let measure = m[`strMeasure${i}`];

        if (ing && ing.trim().length > 0) {
            list += `<li>${ing.trim()} - ${measure.trim()}</li>`;
        }
    }

    document.getElementById("content").innerHTML = `
        <div class="meal-details" style="padding:20px;line-height:1.6;">
            <h2>${m.strMeal}</h2>

            <img src="${m.strMealThumb}" width="350" style="border-radius:10px;margin-bottom:20px;">

            <h3>Instructions:</h3>
            <p>${m.strInstructions}</p>

            <h3>Area: ${m.strArea}</h3>
            <h3>Category: ${m.strCategory}</h3>

            <h3>Recipes:</h3>
            <ul style="list-style:circle;margin-left:20px;">
                ${list}
            </ul>

            <h3>Tags:</h3>
            <p>${tags.length ? tags.join(" , ") : "No Tags"}</p>

            <div style="margin-top:15px;">
                <a href="${m.strSource}" target="_blank" style="color:#0af;">Source</a> |
                <a href="${m.strYoutube}" target="_blank" style="color:#0af;">YouTube</a>
            </div>
        </div>
    `;
}


function showContact() {
    closeMenu();
    document.getElementById("content").innerHTML = `
        <form oninput="validateForm()">
            <input id="name" placeholder="Name">
            <input id="email" placeholder="Email">
            <input id="phone" placeholder="Phone">
            <input id="age" placeholder="Age">
            <input id="password" placeholder="Password" type="password">
            <button id="submitBtn" disabled>Submit</button>
        </form>
    `;
}

function validateForm() {
    let name = /^[A-Za-z ]+$/;
    let email = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
    let phone = /^[0-9]{10,12}$/;
    let age = /^[1-9][0-9]?$/;
    let pass = /^.{5,}$/;

    let valid =
        name.test(document.getElementById("name").value) &&
        email.test(document.getElementById("email").value) &&
        phone.test(document.getElementById("phone").value) &&
        age.test(document.getElementById("age").value) &&
        pass.test(document.getElementById("password").value);

    document.getElementById("submitBtn").disabled = !valid;
}
