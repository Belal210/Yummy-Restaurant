
const nameRegex = /^[a-z0-9_-]{3,15}$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const phoneRegex = /^(\+2)?01[0125][0-9]{8}$/;
const ageRegex = /^(0?[1-9]|[1-9][0-9]|1[0-9]{2}|200)$/;
const passwordRegex =
  /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;

let toutchedNameInput = false;
let toutchedEmailInput = false;
let toutchedPhoneInput = false;
let toutchedAgeInput = false;
let toutchedPasswordInput = false;
let toutchedRepasswordInput = false;

$(function () {
  SearchByMealName("").then(() => {
    $("#loading").fadeOut(600);
    $("body").removeClass("overflow-hidden")
  });
});

// * Side nav animation
function openSideNav() {
  $(".side-nav-menu").animate({ left: "0px" }, 500);
  $("#open-close-icon").removeClass("fa-bars");
  $("#open-close-icon").addClass("fa-xmark");

  for (let i = 4; i >= 0; i--) {
    $(".links li")
      .eq(i)
      .animate({ bottom: "0px" }, (6 - i) * 100);
  }
}

function closeSideNav() {
  let navtabOuterWidth = $(".nav-tab").outerWidth();

  $(".side-nav-menu").animate({ left: -navtabOuterWidth }, 500);
  $("#open-close-icon").removeClass("fa-xmark");
  $("#open-close-icon").addClass("fa-bars");

  $(".links li").animate({ bottom: "300px" }, 500);
}
closeSideNav();

$("#open-close-icon").on("click", () => {
  if ($(".side-nav-menu").css("left") == "0px") {
    closeSideNav();
  } else {
    openSideNav();
  }
});

// * Get and display home meals

function displayMeals(arr) {
  let cartoona = "";
  for (let item of arr) {
    cartoona += `<div class="col-sm-6 col-md-4 col-lg-3">
                    <div onclick="getMealDetails('${item.idMeal}')" class="meal position-relative cursor-pointer overflow-hidden rounded-2">
                        <img class="w-100" src=${item.strMealThumb} alt="meal">
                        <div class="layer d-flex align-items-center text-black p-2">
                            <h3 class="">${item.strMeal}</h3>
                        </div>

                    </div>
                </div>`;
  }

  $("#row-data").html(cartoona);
}

// * Get and display categories
async function getCategories() {
  $("#inner-loading").css("display" , "flex")

  $("#search-container").html("");

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/categories.php`
  );
  response = await response.json();

  displayCategories(response.categories);
  $("#inner-loading").fadeOut(400)
}
function displayCategories(arr) {
  let cartoona = "";
  for (let category of arr) {
    cartoona += `<div class="col-sm-6 col-md-4 col-lg-3">
                        <div onclick="getCategoryMeals('${
                          category.strCategory
                        }')" class="meal p-3 position-relative cursor-pointer overflow-hidden rounded-2">
                            <img class="w-100" src=${
                              category.strCategoryThumb
                            } alt="meal">
                            <div class="layer text-center text-black p-2">
                                <h3 class="">${category.strCategory}</h3>
                                <p>${category.strCategoryDescription
                                  .split(" ")
                                  .slice(0, 20)
                                  .join(" ")}</p>
                            </div>

                        </div>
                    </div>`;
  }

  $("#row-data").html(cartoona);
}

$("#categories").on("click", ()=>{
  getCategories()
  closeSideNav()
});

// * Get and display Areas
async function getArea() {
  $("#inner-loading").css("display" , "flex")

  $("#search-container").html("");

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/list.php?a=list`
  );
  response = await response.json();

  displayArea(response.meals);
  $("#inner-loading").fadeOut(400)
}
function displayArea(arr) {
  let cartoona = "";
  for (let area of arr) {
    cartoona += `<div class="col-sm-6 col-md-4 col-lg-3">
                        <div onclick="getAreaMeals('${area.strArea}')" class="cursor-pointer text-center rounded-2 item p-2 rounded-3">
                            <i class="fa-solid fa-house-laptop fa-4x"></i>
                            <h3 class="mt-2">${area.strArea}</h3>
                        </div>
                    </div>`;
  }

  $("#row-data").html(cartoona);
}
$("#area").on("click", ()=>{
  getArea()
  closeSideNav()
});

// * Get and display Ingredients
async function getIngredients() {
  $("#inner-loading").css("display" , "flex")

  $("#search-container").html("");

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/list.php?i=list`
  );
  response = await response.json();

  displayIngredients(response.meals.slice(0, 20));
  $("#inner-loading").fadeOut(400)
}
function displayIngredients(arr) {
  let cartoona = "";
  for (let ingredient of arr) {
    cartoona += `<div class="col-sm-6 col-md-4 col-lg-3">
                        <div onclick="getIngredientsMeals('${
                          ingredient.strIngredient
                        }')" class="cursor-pointer text-center rounded-2 item p-2 rounded-3">
                            <i class="fa-solid fa-drumstick-bite fa-4x"></i>
                            <h3 class="mt-2">${ingredient.strIngredient}</h3>
                            <p>${ingredient.strDescription
                              .split(" ")
                              .slice(0, 20)
                              .join(" ")}</p>
                        </div>
                    </div>`;
  }

  $("#row-data").html(cartoona);
}
$("#ingredients").on("click", ()=>{
  getIngredients()
  closeSideNav()
});

// ^ get meals of every category

async function getCategoryMeals(category) {
  $("#inner-loading").css("display" , "flex")

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`
  );
  response = await response.json();

  displayMeals(response.meals.slice(0, 20));
  $("#inner-loading").fadeOut(400)
}

// ^ get meals of every area

async function getAreaMeals(area) {
  $("#inner-loading").css("display" , "flex")

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
  );
  response = await response.json();

  displayMeals(response.meals.slice(0, 20));
  $("#inner-loading").fadeOut(400)
}

// ^ get meals of every ingredients

async function getIngredientsMeals(ingredients) {
  $("#inner-loading").css("display" , "flex")

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredients}`
  );
  response = await response.json();

  displayMeals(response.meals.slice(0, 20));
  $("#inner-loading").fadeOut(400)
}

// ^ get and display meal details
async function getMealDetails(mealID) {
  closeSideNav()

  $("#inner-loading").css("display" , "flex")

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealID}`
  );
  response = await response.json();

  displayMealDetails(response.meals[0]);
  $("#inner-loading").fadeOut(400)
}
function displayMealDetails(meal) {
  $("#search-container").html("");

  let ingredient = ``;
  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredient += `<li class="alert alert-primary p-1 m-2">${
        meal[`strMeasure${i}`]
      } ${meal[`strIngredient${i}`]}</li>`;
    }
  }

  let tags = meal.strTags ? meal.strTags.split(",") : ["No tags for this meal"];
  let tagsContainer = "";
  for (let i = 0; i < tags.length; i++) {
    tagsContainer += `<li class="alert alert-danger p-1 m-2">${tags[i]}</li>`;
  }

  let cartoona = `<div class="col-lg-4">
                    <img class="w-100 rounded-2 mb-2" src=${meal.strMealThumb} alt="meal">
                    <h2>${meal.strMeal}</h2>
                </div>
                <div class="col-lg-8">
                    <h2>Instructions</h2>
                    <p>${meal.strInstructions}</p>
                    <h4><span class="fw-bold fs-3">Area : </span>${meal.strArea}</h4>
                    <h4><span class="fw-bold fs-3">Category : </span>${meal.strCategory}</h4>
                    <h3 class="fw-semibold">Recipes :</h3>
                    <ul class="list-unstyled d-flex flex-wrap">
                        ${ingredient}
                    </ul>
                    <h3 class="fw-semibold tags">Tags :</h3>
                    <ul class="list-unstyled d-flex flex-wrap">
                        ${tagsContainer}
                    </ul>
                    <a class="btn btn-success me-2" href="${meal.strSource} target="_blank">Source</a>
                    <a class="btn btn-danger" href="${meal.strYoutube}" target="_blank">Youtube</a>

                </div>
                    `;

  $("#row-data").html(cartoona);
}

// * page of search inputs

function showSearchInputs() {
  $("#search-container").html(`<div class="row p-3 p-md-5 g-3">
                                    <div class="col-md-6">
                                        <input id="search-by-name" class="form-control bg-transparent text-white" type="text" placeholder="Search By Name">
                                    </div>
                                    <div class="col-md-6">
                                        <input id="first-letter-search"  class="form-control bg-transparent text-white" type="text" placeholder="Search By First Letter">
                                    </div>
                                 </div>`);
  $("#row-data").html("");
}

$(".links #search").on("click", () => {
  showSearchInputs();
  closeSideNav()

  $("#search-by-name").on("input" , (e) => {
    SearchByMealName(e.target.value)
  })


  $("#first-letter-search").on("paste", (e) => {
    e.preventDefault();
  });
  $("#first-letter-search").on("input", (e) => {
    if (e.target.value.length > 1) {
      e.target.value = e.target.value.charAt(0);
    }

    SearchByFirstLetter(e.target.value);

  });
});

async function SearchByMealName(name) {

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`
  );
  response = await response.json();

  response.meals ? displayMeals(response.meals) : displayMeals([]);
  
}

async function SearchByFirstLetter(firstLetter) {
  firstLetter == "" ? (firstLetter = "a") : "";

  let response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?f=${firstLetter}`
  );
  response = await response.json();

  response.meals ? displayMeals(response.meals) : displayMeals([]);
}

// ^ Show contact page

function showContact() {
  $("#search-container").html("")

  $("#row-data")
    .html(`<div class="contact min-vh-100 d-flex justify-content-center align-items-center">
        <div class=" w-75 text-center mx-auto">
            <form action="">
                <div class="row g-4">
                    <div class="col-md-6">
                        <input id="name-input" type="text" class="form-control" required placeholder="Enter Your Name">
                        <div class="alert alert-danger w-100 mt-2 mb-0 py-2 d-none ">Should be at least 3 chars and special characters not allowed</div>
                    </div>
                    <div class="col-md-6">
                        <input id="email-input" type="email" class="form-control" required placeholder="Enter Your Email">
                        <div class="alert alert-danger w-100 mt-2 mb-0 py-2 d-none ">Invalid email enter (exampel@ggg.ccc)</div>
                    </div>
                    <div class="col-md-6">
                        <input id="phone-input" type="tel" class="form-control" required placeholder="Enter Your Phone">
                        <div class="alert alert-danger w-100 mt-2 mb-0 py-2 d-none ">Enter a valid phone number</div>
                    </div>
                    <div class="col-md-6">
                        <input id="age-input" type="number" class="form-control" required placeholder="Enter Your Age">
                        <div class="alert alert-danger w-100 mt-2 mb-0 py-2 d-none ">Enter a valid age</div>
                    </div>
                    <div class="col-md-6">
                        <input id="password-input" type="password" class="form-control" required placeholder="Enter Your Password">
                        <div class="alert alert-danger w-100 mt-2 mb-0 py-2 d-none ">Enter a valid password (Minimum 8 chars, at least one upper case English letter, one lower case English letter, one number and one special char)</div>
                    </div>
                    <div class="col-md-6">
                        <input id="repassword-input" type="password" class="form-control" required placeholder="Confirm Your Password">
                        <div class="alert alert-danger w-100 mt-2 mb-0 py-2 d-none ">The passwords are not the same</div>
                    </div>
                </div>
                <button type="reset" id="submit-btn" class="btn btn-outline-danger mt-4 px-4" type="submit" disabled>Submit</button>
            </form>
        </div>
    </div>`);

  $(".contact input").on("input", () => {
    validateInputs();
  });

  $(".contact #name-input").on("focus", () => (toutchedNameInput = true));
  $(".contact #email-input").on("focus", () => (toutchedEmailInput = true));
  $(".contact #phone-input").on("focus", () => (toutchedPhoneInput = true));
  $(".contact #age-input").on("focus", () => (toutchedAgeInput = true));
  $(".contact #password-input").on(
    "focus",
    () => (toutchedPasswordInput = true)
  );
  $(".contact #repassword-input").on(
    "focus",
    () => (toutchedRepasswordInput = true)
  );
}

$("#contact").on("click", ()=>{
  showContact()
  closeSideNav()
});

// ^ Validate inputs

function nameValidation() {
  return nameRegex.test($("#name-input").val());
}
function emailValidation() {
  return emailRegex.test($("#email-input").val());
}
function phoneValidation() {
  return phoneRegex.test($("#phone-input").val());
}
function ageValidation() {
  return ageRegex.test($("#age-input").val());
}

function passwordValidation() {
  return passwordRegex.test($("#password-input").val());
}
function repasswordValidation() {
  return $("#repassword-input").val() == $("#password-input").val();
}

function validateInputs() {
  if (toutchedNameInput) validationAlerts(nameValidation(), $("#name-input"));
  if (toutchedEmailInput) validationAlerts(emailValidation(), $("#email-input"));
  if (toutchedPhoneInput) validationAlerts(phoneValidation(), $("#phone-input"));
  if (toutchedAgeInput) validationAlerts(ageValidation(), $("#age-input"));
  if (toutchedPasswordInput) validationAlerts(passwordValidation(), $("#password-input"));
  if (toutchedRepasswordInput) validationAlerts(repasswordValidation(), $("#repassword-input"));

  if (
    nameValidation() &&
    emailValidation() &&
    phoneValidation() &&
    ageValidation() &&
    passwordValidation() &&
    repasswordValidation()
  ) {
    $(".contact #submit-btn").removeAttr("disabled");
  } else {
    $(".contact #submit-btn").attr("disabled", true);
  }
}

function validationAlerts(validationFunc, input) {
  if (validationFunc) {
    input.next().removeClass("d-block");
    input.next().addClass("d-none");
  } else {
    input.next().removeClass("d-none");
    input.next().addClass("d-block");
  }
}
