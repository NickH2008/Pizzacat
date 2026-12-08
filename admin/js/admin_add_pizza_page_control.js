const pizzaButton=document.querySelector('.add-pizza-tag')
const pizzaArea=document.querySelector('.add-pizza-part')

const sizeButton=document.querySelector('.add-size-tag')
const sizeArea=document.querySelector('.add-size-part')

const sauceButton=document.querySelector('.add-sauce-tag')
const sauceArea=document.querySelector('.add-sauce-part')

const ingredientButton=document.querySelector('.add-ingredient-tag')
const ingredientArea=document.querySelector('.add-ingredient-part')
function changePart(button, area) {
    button.addEventListener('click', () => {
        document.querySelectorAll('.add-part div').forEach(e=>{e.classList.remove('active')});
        document.querySelectorAll('.sections-control h2').forEach(e=>{e.classList.remove('active')});

        button.classList.add("active");
        area.classList.add("active");
    });
}

changePart(pizzaButton, pizzaArea);
changePart(sizeButton, sizeArea);
changePart(sauceButton, sauceArea);
changePart(ingredientButton, ingredientArea);





function changeExample(input, text) {
    input.addEventListener('input', () => {
        let value = input.value;
        if (input.type === "text") {
            text.textContent = value; // use this if you're only setting plain text
        }else if(input.type==="number"){
            text.textContent =`€${value}`;
        }
    });
}


const sizeName=document.querySelector('#size_name');
const sizeNameExample=document.querySelector('.size-example i');
changeExample(sizeName,sizeNameExample);

const sizePrice=document.querySelector('#size_price');
const sizePriceExample=document.querySelector('.size-example span');
changeExample(sizePrice,sizePriceExample)


const sauceName=document.querySelector('#sauce_name');
const sauceNameExample=document.querySelector('.sauce-option-example i');
changeExample(sauceName,sauceNameExample);

const saucePrice=document.querySelector('#sauce_price');
const saucePriceExample=document.querySelector('.sauce-option-example span');
changeExample(saucePrice,saucePriceExample)


const IngredientName=document.querySelector('#ingredient_name');
const IngredientNameExample=document.querySelector('.ingredient-info i');
changeExample(IngredientName,IngredientNameExample);

const IngredientPrice=document.querySelector('#ingredient_price');
const IngredientPriceExample=document.querySelector('.ingredient-option span');
changeExample(IngredientPrice,IngredientPriceExample)










function previewImage(event, previewElement) {
    const input = event.target;

    if (input.files && input.files[0]) {
        const reader = new FileReader();

        reader.onload = function(e) {
            previewElement.src = e.target.result;
            previewElement.style.display = "block";
        };

        reader.readAsDataURL(input.files[0]);
    }
}

const sauceBigImage = document.querySelector('#new-sauce');
const sauceInput = document.querySelector('#sauce_image');
const sauceIconImage=document.querySelector('.sauce-option-example img')

sauceInput.addEventListener('change', function(event) {
    previewImage(event, sauceBigImage);
    previewImage(event, sauceIconImage);
});


const ingredientInput=document.querySelector('#ingredient_image')
const ingredientIconInput=document.querySelector('#ingredient_icon_image')
const ingredientBigImage=document.querySelector('#new-ingredient')
const ingredientIconImage=document.querySelector('.ingredient-info img')

ingredientInput.addEventListener('change', function(event) {
    previewImage(event, ingredientBigImage);
});
ingredientIconInput.addEventListener('change', function(event) {
    previewImage(event, ingredientIconImage);
});



const pizzaInput=document.querySelector("#pizza_image");
const pizzaImage=document.querySelector("#pizza_example");
pizzaInput.addEventListener('change', function(event) {

    previewImage(event, pizzaImage);
});