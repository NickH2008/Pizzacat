document.querySelectorAll("input").forEach(input => {
    if (input.required) {
        input.addEventListener("blur", () => {
            if (input.value.trim() === "") {
                input.style.border = "2px dashed var(--main-red)";
            } else {
                input.style.border = "";
            }
        });
    }
});
document.addEventListener("DOMContentLoaded", function () {
    document.getElementById('pizzaForm').addEventListener('submit', function (e) {
        e.preventDefault(); // prevent form from reloading the page

        const pizzaImage = document.getElementById('pizza_image').files[0];
        const pizzaName = document.getElementById('pizza_name');
        const pizzaInfo = document.getElementById('comment');
        const pizzaPrice = document.getElementById('pizza_price');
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


        if (pizzaPrice.value === '' || isNaN(pizzaPrice.value)) {
            pizzaPrice.style.border = '2px solid red';
            hasError = true;
        }
        if (!pizzaImage) {
            alert("Please select a pizza image.");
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
        formData.append('pizza_image', pizzaImage);
        formData.append('pizza_name', pizzaName.value);
        formData.append('pizza_info', pizzaInfo.value);
        formData.append('pizza_size', pizzaSize.getAttribute("size_id"));
        formData.append('pizza_sauce', pizzaSauce.getAttribute("sauce_id"));
        formData.append('pizza_price', pizzaPrice.value);

        // Add ingredients with their quantity
        pizzaIngredients.forEach((input, index) => {
            formData.append(`ingredients[${index}][ingredient_id]`, input.getAttribute("ingredient_id"));
            formData.append(`ingredients[${index}][amount]`, input.value);
        });


        // Send request
        fetch('/pizzacat/api/admin/add_pizza.php', {
            method: 'POST',
            body: formData
        })
            .then(res => res.json())
            .then(data => {
                alert(data.message || "Pizza added successfully!");
                console.log(data)
                // Optionally reset form
                window.location.reload();
            })
            .catch(err => {
                console.error("Upload failed:", err);
            });
    });


    document.getElementById('sizeForm').addEventListener('submit', function (e) {
        e.preventDefault(); // prevent default form submission

        const sizeNameRaw = document.getElementById('size_name');
        const sizeName = sizeNameRaw.value.toLowerCase().replace(/\s+/g, '_');

        const sizePrice = document.getElementById('size_price');

        sizeNameRaw.style.border = '';
        sizePrice.style.border = '';

        let hasError = false;

        if (sizeNameRaw.value === '') {
            sizeNameRaw.style.border = '2px solid red';
            hasError = true;
        }

        // Validate price (must be a number)
        if (sizePrice.value === '' || isNaN(sizePrice.value)) {
            sizePrice.style.border = '2px solid red';
            hasError = true;
        }

        if (hasError) {
            // Optionally show an alert or message
            console.warn("Please fill all required fields correctly.");
            return;
        }

        const formData = new FormData();
        formData.append('size_name', sizeName);
        formData.append('size_price', sizePrice.value);

        fetch('/pizzacat/api/admin/add_size.php', {
            method: 'POST',
            body: formData
        })
            .then(response => response.json()) // or .json() if PHP returns JSON
            .then(data => {
                alert(data.message);
            })
            .catch(error => {
                console.error('Error:', error);
                alert(error);
            });
    });


    document.getElementById('sauceForm').addEventListener('submit', function (e) {
        e.preventDefault(); // prevent default form submission

        const sauceNameRaw = document.getElementById('sauce_name');
        const sauceName = sauceNameRaw.value.toLowerCase().replace(/\s+/g, '_');
        const saucePrice = document.getElementById('sauce_price');
        const sauceImage = document.getElementById('sauce_image').files[0];

        sauceNameRaw.style.border = '';
        saucePrice.style.border = '';

        let hasError = false;

        if (sauceNameRaw.value === '') {
            sauceNameRaw.style.border = '2px solid red';
            hasError = true;
        }
        if (!sauceImage) {
            hasError = true;
        }
        // Validate price (must be a number)
        if (saucePrice.value === '' || isNaN(saucePrice.value)) {
            saucePrice.style.border = '2px solid red';
            hasError = true;
        }

        if (hasError) {
            // Optionally show an alert or message
            console.warn("Please fill all required fields correctly.");
            return;
        }


        const formData = new FormData();
        formData.append('sauce_name', sauceName);
        formData.append('sauce_price', saucePrice.value);
        formData.append('sauce_image', sauceImage); // append the image

        fetch('/pizzacat/api/admin/add_sauce.php', {
            method: 'POST',
            body: formData
        })
            .then(response => response.json())
            .then(data => {
                alert(data.message);
            })
            .catch(error => {
                console.error('Error:', error);
            });
    });


    document.getElementById('ingredientForm').addEventListener('submit', function (e) {
        e.preventDefault(); // prevent default form submission

        const ingredientNameRaw = document.getElementById('ingredient_name');
        const ingredientName = ingredientNameRaw.value.toLowerCase().replace(/\s+/g, '_');
        const ingredientPrice = document.getElementById('ingredient_price');
        const ingredientIconImage = document.getElementById('ingredient_icon_image').files[0];
        const ingredientImage = document.getElementById('ingredient_image').files[0];


        ingredientNameRaw.style.border = '';
        ingredientPrice.style.border = '';


        let hasError = false;

        if (ingredientNameRaw.value === '') {
            ingredientNameRaw.style.border = '2px solid red';
            hasError = true;
        }
        if (!ingredientImage) {
            hasError = true;
        }
        if (!ingredientIconImage) {
            hasError = true;
        }
        // Validate price (must be a number)
        if (ingredientPrice.value === '' || isNaN(ingredientPrice.value)) {
            ingredientPrice.style.border = '2px solid red';
            hasError = true;
        }

        if (hasError) {
            // Optionally show an alert or message
            console.warn("Please fill all required fields correctly.");
            return;
        }


        const formData = new FormData();
        formData.append('ingredient_name', ingredientName);
        formData.append('ingredient_price', ingredientPrice.value);
        formData.append('ingredient_image', ingredientImage);
        formData.append('ingredient_icon', ingredientIconImage);
        // append the image

        fetch('/pizzacat/api/admin/add_ingredient.php', {
            method: 'POST',
            body: formData
        })
            .then(response => response.json())
            .then(data => {
                alert(data.message);

            })
            .catch(error => {
                console.error('Error:', error);
            });
    });
});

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
