const cancelButton = document.querySelector('#cancel');
cancelButton.addEventListener('click', () => {
    window.location.href = '/pizzacat/customizePizza';
})

function totalPrice() {
    let totalIngredientPrice = 0;
    let total = 0;

    const sizeInput = document.querySelector('.size-part input[type="radio"]:checked');
    const sauceInput = document.querySelector('.sauce-part input[type="radio"]:checked');

    const sizePrice = parseFloat(sizeInput?.getAttribute("price")) || 0;
    const saucePrice = parseFloat(sauceInput?.getAttribute("price")) || 0;

    const allIngredientInputs = document.querySelectorAll('.ingredient-part input[type="number"]');
    const pizzaIngredients = Array.from(allIngredientInputs).filter(input => Number(input.value) > 0);

    pizzaIngredients.forEach(ingredient => {
        const price = parseFloat(ingredient.getAttribute("price"));
        const quantity = Number(ingredient.value);
        console.log(quantity)
        totalIngredientPrice += price * quantity;
        console.log(totalIngredientPrice)
    });

    total = totalIngredientPrice + sizePrice + saucePrice;
    const totalPriceContainer = document.getElementById("total_price");
    totalPriceContainer.textContent = `Total: €${total.toFixed(2)}`;
}


document.querySelector('.customizePizza-menu-part').addEventListener('submit', function (e) {
    e.preventDefault(); // prevent form from reloading the page


    const pizzaName = document.getElementById('pizza_name');
    const pizzaInfo = document.getElementById('comment');
    const pizzaSize = document.querySelector('.size-part input[type="radio"]:checked');
    const pizzaSauce = document.querySelector('.sauce-part input[type="radio"]:checked');

    const allIngredientInputs = document.querySelectorAll('.ingredient-part input[type="number"]');
    const pizzaIngredients = Array.from(allIngredientInputs).filter(input => Number(input.value) > 0);

    // Reset borders
    pizzaName.style.border = '';
    pizzaInfo.style.border = '';
    allIngredientInputs.forEach(input => input.style.border = '');

    let hasError = false;

    if (!pizzaName.value.trim()) {
        pizzaName.style.border = '2px solid red';
        hasError = true;
    }

    if (!pizzaInfo.value.trim()) {
        pizzaInfo.style.border = '2px solid red';
        hasError = true;
    }


    if (!pizzaSize) {
        alert("Please select a pizza size.");
        hasError = true;
    }

    if (!pizzaSauce) {
        alert("Please select a sauce.");
        hasError = true;
    }

    if (pizzaIngredients.length === 0) {
        allIngredientInputs.forEach(input => {
            input.style.border = '2px solid red';
        });
        alert("Please select at least one ingredient.");
        hasError = true;
    }

    if (hasError) {
        console.warn("Form contains errors. Fix them before submitting.");
        return;
    }

    // Prepare data
    const formData = new FormData();
    formData.append('pizza_name', pizzaName.value);
    formData.append('pizza_info', pizzaInfo.value);
    formData.append('pizza_size', pizzaSize.getAttribute("size_id"));
    formData.append('pizza_sauce', pizzaSauce.getAttribute("sauce_id"));

    // Add ingredients with their quantity
    pizzaIngredients.forEach((input, index) => {
        formData.append(`ingredients[${index}][ingredient_id]`, input.getAttribute("ingredient_id"));
        formData.append(`ingredients[${index}][amount]`, input.value);
    });
    for (const [key, value] of formData.entries()) {
        console.log(`${key}: ${value}`);
    }

    // Send request
    fetch('/pizzacat/api/public/customize_pizza.php', {
        method: 'POST',
        body: formData
    })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                window.location.reload();
            } else {
                alert("fail:"+data.message);
                console.log(data)
            }
            // Optionally reset form

        })
        .catch(err => {
            console.error("Upload failed:", err);
        });
});
fetch('/pizzacat/api/public/get_all_sauces.php')
    .then(res => res.json())
    .then(data => {
        if (!data.success || !Array.isArray(data.sauces)) {
            throw new Error("Invalid response from server");
        }

        const sauceContainer = document.querySelector('.sauce-part');
        data.sauces.forEach((sauce, index) => {

            const {radio, label} = createSauceOption(sauce, index);
            sauceContainer.appendChild(radio);
            sauceContainer.appendChild(label);
            pizzaAddSauce();
        });
    })
    .catch(err => {
        console.error('Failed to load sauces:', err);
    });


fetch('/pizzacat/api/public/get_all_size.php')
    .then(res => res.json())
    .then(data => {
        if (!data.success || !Array.isArray(data.size)) {
            throw new Error("Invalid response from server");
        }

        const sizeContainer = document.querySelector('.size-part');
        data.size.forEach((sizeItem, index) => {
            const {radio, label} = createSizeOption(sizeItem, index);
            sizeContainer.appendChild(radio);
            sizeContainer.appendChild(label);
        });
        pizzaAddSize();
    })
    .catch(err => {
        console.error('Failed to load sizes:', err);
    });

fetch('/pizzacat/api/public/get_all_ingredients.php')
    .then(res => res.json())
    .then(data => {
        if (!data.success || !Array.isArray(data.ingredient)) {
            throw new Error("Invalid response from server");
        }

        const ingredients = document.querySelector('.ingredient-part');
        data.ingredient.forEach((ingredient) => {
            const {ingredientContainer} = createIngredientOption(ingredient);
            ingredients.appendChild(ingredientContainer);
        });
        const ingredientElements = ingredients.querySelectorAll('.ingredient');
        ingredientElements.forEach(ingredient => {
            ingredientButtonControl(ingredient);
        })


    })
    .catch(err => {
        console.error('Failed to load sizes:', err);
    });


//control element
function pizzaAddSize() {


    const sizeInputs = document.querySelectorAll('input[name="size"]');
    const pizzaSizeImage = document.querySelectorAll('.customizePizza-image-container img');

    sizeInputs.forEach(input => {
        input.addEventListener('change', () => {
            const selectedSize = document.querySelector('input[name="size"]:checked').value.toLowerCase();
            totalPrice()
            pizzaSizeImage.forEach(image => {
                image.classList.remove('size-small', 'size-medium', 'size-large');

                if (selectedSize.includes('small')) {
                    image.classList.add('size-small');
                } else if (selectedSize.includes('medium')) {
                    image.classList.add('size-medium');
                } else {
                    image.classList.add('size-large');
                }
            });
        });
    });

}

function pizzaAddSauce() {
    const sauceInputs = document.querySelectorAll('input[name="sauce"]');
    const pizzaSauceImage = document.querySelector('#sauce');

    sauceInputs.forEach(input => {
        input.addEventListener('change', () => {
            const selectedSauce = document.querySelector('input[name="sauce"]:checked').value;
            totalPrice()
            if (selectedSauce === "no_sauce") {
                pizzaSauceImage.style.opacity = "0";
            } else {
                pizzaSauceImage.style.opacity = "1";
            }
            const basePath = './public/Assets/customizePizza/';
            const extensions = ['png', 'jpg', 'jpeg', 'webp'];
            let found = false;

            for (let ext of extensions) {
                const testImg = new Image();
                testImg.src = `${basePath}${selectedSauce}.${ext}`;

                testImg.onload = function () {
                    if (!found) {
                        found = true;
                        pizzaSauceImage.src = testImg.src;
                    }
                };
            }
        });
    });
}


//creat element
//sauce
function createSauceOption(sauce, index) {
    const value = sauce.sauce_name;
    const labelText = value.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());


    // Create radio input
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'sauce';
    radio.value = value;
    radio.setAttribute("price", sauce.price)
    radio.setAttribute('sauce_id', sauce.sauce_id);
    radio.id = value;
    if (index === 0) {
        radio.checked = true;
        radio.required = true;

    }

    // Create label
    const label = document.createElement('label');
    label.setAttribute('for', value);

    // Create image
    const img = document.createElement('img');


    if (value === 'no_sauce') {
        img.src = `./public/Assets/customizePizza/pizza_dough.png`;
    } else {
        const basePath = './public/Assets/customizePizza/';
        const extensions = ['png', 'jpg', 'jpeg', 'webp'];
        let found = false;

        for (let ext of extensions) {
            const testImg = new Image();
            testImg.src = `${basePath}${value}.${ext}`;

            testImg.onload = function () {
                if (!found) {
                    found = true;
                    img.src = testImg.src;
                }
            };
        }
    }

    img.alt = labelText;

    const price = document.createElement('span');
    price.innerText = `€${sauce.price}`;

    // Add text and image to label
    label.appendChild(img);
    label.appendChild(document.createTextNode(labelText));
    label.appendChild(price)

    return {radio, label};
}

function createSizeOption(size, index) {
    const value = size.size;
    const labelText = value.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    const imageFile = "pizza_size.png"


    // Create radio input
    const radio = document.createElement('input');
    radio.type = 'radio';
    radio.name = 'size';
    radio.value = value;
    radio.setAttribute('price', size.price);
    radio.setAttribute('size_id', size.size_id);
    radio.id = value;
    if (index === 1) {
        radio.checked = true;
        radio.required = true;

    }

    // Create label
    const label = document.createElement('label');
    label.setAttribute('for', value);

    // Create image
    const img = document.createElement('img');
    img.src = `./public/Assets/customizePizza/${imageFile}`;
    img.alt = labelText;
    if (value.includes('small')) {
        img.classList.add('size-small');
    } else if (value.includes('medium')) {
        img.classList.add('size-medium');
    } else if (value.includes('large')) {
        img.classList.add('size-large');
    }

    const price = document.createElement('span');
    price.innerText = `€${size.price}`;

    // Add text and image to label
    label.appendChild(img);
    label.appendChild(document.createTextNode(labelText));
    label.appendChild(price);

    return {radio, label};
}

function createIngredientOption(ingredient) {
    const value = ingredient.ingredient_name;
    const labelText = value.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

    // const imageFile = "BBQ_sauce.png";

    const input = document.createElement('input');
    input.type = 'number';
    input.name = value;
    input.value = '0';
    input.setAttribute('ingredient_id', ingredient.ingredient_id);
    input.id = value;
    input.min = '0';
    input.max = '5';
    input.setAttribute("price", ingredient.price)
    input.setAttribute("readonly", "true")

    const ingredientContainer = document.createElement('div');
    ingredientContainer.classList.add('ingredient');

    const label = document.createElement('label');
    label.setAttribute('for', value);

    const img = document.createElement('img');

    const basePath = './public/Assets/customizePizza/';
    const extensions = ['png', 'jpg', 'jpeg', 'webp'];
    let found = false;

    for (let ext of extensions) {
        const testImg = new Image();
        testImg.src = `${basePath}${value}_icon.${ext}`;

        testImg.onload = function () {
            if (!found) {
                found = true;
                img.src = testImg.src;
            }
        };
    }
    img.alt = labelText;

    //price
    const price = document.createElement('span');
    price.classList.add('price');
    price.innerText = ` €${ingredient.price}`;

    const ingredientInfo = document.createElement('div');
    ingredientInfo.classList.add('ingredient-info');
    ingredientInfo.appendChild(img);
    ingredientInfo.appendChild(label);


    const removeButton = document.createElement('button');
    removeButton.classList.add('remove-ingredient');
    removeButton.setAttribute("ingredient", value);
    removeButton.type = 'button';

    const addButton = document.createElement('button');
    addButton.classList.add('add-ingredient');
    addButton.type = 'button';
    addButton.setAttribute("ingredient", value);
    addButton.innerHTML = '+';


    const ingredientOption = document.createElement('div');
    ingredientOption.classList.add('ingredient-option');
    ingredientOption.appendChild(price)
    ingredientOption.appendChild(removeButton);
    ingredientOption.appendChild(input);
    ingredientOption.appendChild(addButton);


    label.appendChild(img);
    label.appendChild(document.createTextNode(labelText));

    ingredientContainer.appendChild(ingredientInfo);
    ingredientContainer.appendChild(ingredientOption);


    return {ingredientContainer};
}

function ingredientButtonControl(ingredient) {


    const addButton = ingredient.querySelector('.add-ingredient');
    const removeButton = ingredient.querySelector('.remove-ingredient');
    const input = ingredient.querySelector('input');

    const updateRemoveButton = (value) => {
        if (value <= 0) {
            removeButton.classList.remove('remove');
            removeButton.classList.add('stop');
            removeButton.innerHTML = `  <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20.5001 6H3.5" stroke="var(--main-red)" stroke-width="1.5" stroke-linecap="round"/>
                        <path d="M9.5 11L10 16" stroke="var(--main-red)" stroke-width="1.5" stroke-linecap="round"/>
                        <path d="M14.5 11L14 16" stroke="var(--main-red)" stroke-width="1.5" stroke-linecap="round"/>
                        <path d="M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571C8.65431 4.03708 8.69575 3.91276 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697C15.5433 4.62992 15.5522 4.65651 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6" stroke="var(--main-red)" stroke-width="1.5"/>
                        <path d="M18.3735 15.3991C18.1965 18.054 18.108 19.3815 17.243 20.1907C16.378 21 15.0476 21 12.3868 21H11.6134C8.9526 21 7.6222 21 6.75719 20.1907C5.89218 19.3815 5.80368 18.054 5.62669 15.3991L5.16675 8.5M18.8334 8.5L18.6334 11.5" stroke="var(--main-red)" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>`;

        } else if (value === 1) {
            removeButton.classList.add('remove');
            removeButton.classList.remove('stop');
            removeButton.innerHTML = `  <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20.5001 6H3.5" stroke="var(--main-red)" stroke-width="1.5" stroke-linecap="round"/>
                        <path d="M9.5 11L10 16" stroke="var(--main-red)" stroke-width="1.5" stroke-linecap="round"/>
                        <path d="M14.5 11L14 16" stroke="var(--main-red)" stroke-width="1.5" stroke-linecap="round"/>
                        <path d="M6.5 6C6.55588 6 6.58382 6 6.60915 5.99936C7.43259 5.97849 8.15902 5.45491 8.43922 4.68032C8.44784 4.65649 8.45667 4.62999 8.47434 4.57697L8.57143 4.28571C8.65431 4.03708 8.69575 3.91276 8.75071 3.8072C8.97001 3.38607 9.37574 3.09364 9.84461 3.01877C9.96213 3 10.0932 3 10.3553 3H13.6447C13.9068 3 14.0379 3 14.1554 3.01877C14.6243 3.09364 15.03 3.38607 15.2493 3.8072C15.3043 3.91276 15.3457 4.03708 15.4286 4.28571L15.5257 4.57697C15.5433 4.62992 15.5522 4.65651 15.5608 4.68032C15.841 5.45491 16.5674 5.97849 17.3909 5.99936C17.4162 6 17.4441 6 17.5 6" stroke="var(--main-red)" stroke-width="1.5"/>
                        <path d="M18.3735 15.3991C18.1965 18.054 18.108 19.3815 17.243 20.1907C16.378 21 15.0476 21 12.3868 21H11.6134C8.9526 21 7.6222 21 6.75719 20.1907C5.89218 19.3815 5.80368 18.054 5.62669 15.3991L5.16675 8.5M18.8334 8.5L18.6334 11.5" stroke="var(--main-red)" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>`;

        } else {
            removeButton.classList.remove('remove');
            removeButton.classList.remove('stop');
            removeButton.innerHTML = '-';

        }
    };
    const ingredients = document.querySelector('.customizePizza-image-container');
    // add
    addButton.addEventListener('click', () => {
        totalPrice()
        let currentValue = parseInt(input.value);
        if (currentValue < parseInt(input.max)) {

            let imageName = addButton.getAttribute('ingredient');
            const img = document.createElement('img');

            const basePath = './public/Assets/customizePizza/';
            const extensions = ['png', 'jpg', 'jpeg', 'webp'];
            let found = false;

            for (let ext of extensions) {
                const testImg = new Image();
                testImg.src = `${basePath}${imageName}.${ext}`;

                testImg.onload = function () {
                    if (!found) {
                        found = true;
                        img.src = testImg.src;
                    }
                };
            }

            // img.alt = imageName;
            let random = Math.floor(Math.random() * 360);

            img.setAttribute('ingredient', imageName);
            img.classList.add(document.querySelector('.customizePizza-image-container img').classList.item(0));
            img.style.transform = `rotate(${random}deg)`;
            ingredients.appendChild(img);
            pizzaAddSize();
            totalPrice()

            currentValue++;
            input.value = currentValue;
            updateRemoveButton(currentValue);
        }
    });

    // remove
    removeButton.addEventListener('click', () => {
        totalPrice()
        let currentValue = parseInt(input.value);
        if (currentValue > 0) {
            totalPrice()
            let ingredientName = removeButton.getAttribute('ingredient');
            let removeImg = ingredients.querySelectorAll(`img[ingredient="${ingredientName}"]`);


            if (removeImg) {
                removeImg[removeImg.length - 1].remove();
            } else {
                console.warn(`No image found for ingredient: ${ingredientName}`);
            }

            currentValue--;
            input.value = currentValue;
            updateRemoveButton(currentValue);
        }
    });
    updateRemoveButton(parseInt(input.value));
}


totalPrice()

function alert(message) {
    const existing = document.querySelector('.custom-alert');
    if (existing) existing.remove();


    const alertDiv = document.createElement('div');
    alertDiv.className = 'custom-alert';
    alertDiv.textContent = message;


    alertDiv.style.position = 'fixed';
    alertDiv.style.top = '50px';
    alertDiv.style.left = '50%';
    alertDiv.style.transform = 'translateX(-50%)';
    alertDiv.style.backgroundColor = 'var(--main-red)';
    alertDiv.style.color = '#fff';
    alertDiv.style.padding = '15px 30px';
    alertDiv.style.borderRadius = '5px';
    alertDiv.style.boxShadow = '0 0 10px rgba(0,0,0,0.5)';
    alertDiv.style.zIndex = '9999';
    alertDiv.style.fontSize = '16px';
    alertDiv.style.fontFamily = 'var(--logo-font)';


    document.body.appendChild(alertDiv);


    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}
