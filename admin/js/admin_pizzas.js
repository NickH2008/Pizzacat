let PIZZAS = [];
fetch('/pizzacat/api/admin/get_all_pizzas.php')
    .then(res => res.json())
    .then(data => {
        if (!data.success || !Array.isArray(data.pizzas)) {
            console.log("Fetched data:", data);
            throw new Error("Invalid response from server");
        }
        PIZZAS = data.pizzas
        appendPizzas(PIZZAS);

    })
    .catch(err => {
        console.error('Failed to load orders:', err);
    });


function createPizzaElement(pizzaData) {
    const pizzaDiv = document.createElement('div');
    pizzaDiv.className = 'pizza';
    pizzaDiv.setAttribute("pizza_type", pizzaData.type);
    pizzaDiv.setAttribute("pizza_category", pizzaData.category);


    const imageDiv = document.createElement('div');
    imageDiv.className = 'pizza-image';
    if (pizzaData.category=="vegan") {

        const span = document.createElement('span');
        span.className = 'pizza-category';
        span.textContent = pizzaData.category;
        span.style.backgroundColor = "green";
        imageDiv.appendChild(span);

        imageDiv.style.border= `2px solid Green`;

    }else if (pizzaData.category=="vegetarian") {

        const span = document.createElement('span');
        span.className = 'pizza-category';
        span.style.backgroundColor = "lightgreen";
        span.textContent = pizzaData.category;
        imageDiv.appendChild(span);


        imageDiv.style.border= `2px solid lightgreen`;
    }
    if (pizzaData.discount_name) {
        const span = document.createElement('span');
        span.className = 'pizza-span';
        span.textContent = pizzaData.discount_name;
        imageDiv.appendChild(span);
    }

    const img = document.createElement('img');
    img.src = `../public/Assets/pizzas/${pizzaData.pizza_image}`;
    img.alt = '';
    imageDiv.appendChild(img);


    const textDiv = document.createElement('div');
    textDiv.className = 'pizza-text';

    const title = document.createElement('h1');
    title.textContent = pizzaData.pizza_name.replace(/_/g, ' ');

    const description = document.createElement('p');
    description.textContent = pizzaData.pizza_info;

    const price = document.createElement('p');
    price.className = 'price';
    price.textContent = pizzaData.price ? `€${pizzaData.price}` : '€0.00';

    textDiv.appendChild(title);
    textDiv.appendChild(description);
    textDiv.appendChild(price);


    const idDiv = document.createElement('div');
    idDiv.className = 'pizza-id';

    const idP = document.createElement('p');
    idP.textContent = pizzaData.pizza_id;


    const editsDiv = document.createElement('div');
    editsDiv.className = 'edits';

    const editSvg = document.createElement('div');

    editSvg.innerHTML = `
       <svg viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15.25 12.6665V15.8332C15.25 16.2531 15.0832 16.6558 14.7863 16.9528C14.4893 17.2497 14.0866 17.4165 13.6667 17.4165H2.58333C2.16341 17.4165 1.76068 17.2497 1.46375 16.9528C1.16681 16.6558 1 16.2531 1 15.8332V4.74984C1 4.32991 1.16681 3.92718 1.46375 3.63025C1.76068 3.33332 2.16341 3.1665 2.58333 3.1665H5.75"
                              stroke="#686868" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        <path d="M9.3125 12.508L16.8333 4.90801L13.5083 1.58301L5.9875 9.10384L5.75 12.6663L9.3125 12.508Z"
                              stroke="#686868" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>
`;
    editSvg.setAttribute("pizza_id", pizzaData.pizza_id);

    const deleteSvg = document.createElement('div');

    deleteSvg.innerHTML = `
     <svg viewBox="0 0 21 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M8.25 10.375V17.125M12.75 10.375V17.125M1.5 5.875H19.5M3.75 5.875V18.25C3.75 20.114 5.26104 21.625 7.125 21.625H13.875C15.739 21.625 17.25 20.114 17.25 18.25V5.875H3.75ZM7.125 3.625C7.125 2.38236 8.13236 1.375 9.375 1.375H11.625C12.8677 1.375 13.875 2.38236 13.875 3.625V5.875H7.125V3.625Z"
                              stroke="#686868" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                    </svg>`;

    deleteSvg.setAttribute("pizza_id", pizzaData.pizza_id);


    editsDiv.appendChild(editSvg);
    editsDiv.appendChild(deleteSvg);

    idDiv.appendChild(idP);
    idDiv.appendChild(editsDiv);


    pizzaDiv.appendChild(imageDiv);
    pizzaDiv.appendChild(textDiv);
    pizzaDiv.appendChild(idDiv);

    editSvg.addEventListener('click', () => {
        const pizzaId = editSvg.getAttribute("pizza_id");

        const formData = new FormData();
        formData.append("pizza_id", pizzaId);

        fetch('/pizzacat/api/admin/get_pizza_with_ingredients.php', {
            method: 'POST',
            body: formData
        })
            .then(response => response.json())
            .then(data => {
                console.log("Success:", data);
                if (data.success) {
                    changePizzaDetail(data.pizza);
                } else {
                    alert("Failed to get pizza data");
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert("Error fetching pizza details");
            });
    });

    deleteSvg.addEventListener('click', async () => {
        const confirm = await confirmAlert("Are you sure you want to delete?");
        if (confirm) {
            console.log("deleted");
            const pizzaId = deleteSvg.getAttribute("pizza_id");

            const formData = new FormData();
            formData.append("pizza_id", pizzaId);

            fetch('/pizzacat/api/admin/delete_pizza.php', {
                method: 'POST',
                body: formData
            })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        console.log("Deleted:", data.message);
                        alert(data.message);
                        pizzaDiv.remove();
                    } else {
                        console.warn("Delete failed:", data.message);
                        alert(data.message);
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert("Error fetching pizza details");
                });
        }
    });


    return pizzaDiv;
}

function changePizzaDetail(data) {
    document.querySelector(".detail-container-background").style.display = "flex";


    const pizzaImage = document.querySelector(".pizza-image-edit img");
    pizzaImage.src = `../public/Assets/Pizzas/${data.pizza_image}`;

    const pizzaImageButton = document.querySelector(".pizza-image-edit button");


    pizzaImageButton.addEventListener('click', () => {
        if (data.type === "standard") {
            createPizzaImageEditContainer(data)
        } else {
            alert("you cannot change customize pizza image")
        }

    })

    const pizzaName = document.querySelector("#pizza_name_detail");
    pizzaName.childNodes[0].nodeValue = data.pizza_name;

    const pizzaInfo = document.querySelector("#pizza_info");
    pizzaInfo.childNodes[0].nodeValue = data.pizza_info;

    const pizzaPrice = document.querySelector("#price");
    pizzaPrice.childNodes[0].nodeValue = `€${data.price}`;

    const pizzaEditButton = document.querySelector("#editInfo")
    pizzaEditButton.addEventListener('click', () => {

        createPizzaEditContainer(data);
    })

    const discount = document.querySelector("fieldset");
    discount.setAttribute("pizza_id", data.pizza_id)

    const ingredientDetails = document.querySelector(".ingredient-details");

    data.ingredients.forEach(ingredient => {
        ingredientDetails.appendChild(
            createIngredientElement(ingredient, data.pizza_id)
        );

    });
}


function createIngredientElement(ingredient, pizza_id) {
    const ingredientDiv = document.createElement('div');
    ingredientDiv.className = 'ingredient';

    const nameP = document.createElement('p');
    const ingredient_name_good = ingredient.ingredient_name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    nameP.textContent = ingredient_name_good;

    const idP = document.createElement('p');
    idP.textContent = ingredient.amount;

    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';
    editButton.setAttribute("ingredient_id", ingredient.ingredient_id);
    editButton.setAttribute("pizza_id", pizza_id)


    editButton.addEventListener('click', () => {

        createIngredientEditContainer(ingredient, pizza_id)
    });


    ingredientDiv.appendChild(nameP);
    ingredientDiv.appendChild(idP);
    ingredientDiv.appendChild(editButton);

    return ingredientDiv;
}

document.querySelector(".close").addEventListener('click', () => {
    document.querySelector(".detail-container-background").style.display = "none";
    document.querySelector(".ingredient-details").innerHTML = "";
})


function createIngredientEditContainer(data, pizza_id) {
    const old = document.querySelector('.pizzaIngredient-edit-container');
    if (old) old.remove();

    const container = document.createElement('div');
    container.classList.add('pizzaIngredient-edit-container');
    container.style.display = 'flex';

    // Amount Label + Input
    const labelAmount = document.createElement('label');
    labelAmount.setAttribute('for', 'ingredient-amount');
    const ingredient_name_good = data.ingredient_name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    labelAmount.textContent = `${ingredient_name_good} Amount`;

    const inputAmount = document.createElement('input');
    inputAmount.type = 'number';
    inputAmount.id = 'ingredient-amount';
    inputAmount.value = data.amount;

    const buttonWrapper = document.createElement('div');

    const cancelButton = document.createElement('button');
    cancelButton.textContent = 'Cancel';
    cancelButton.addEventListener('click', () => {
        container.remove();
    });

    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => {
        const formData = new FormData();
        formData.append('pizza_id', pizza_id);
        formData.append('ingredient_id', data.ingredient_id);

        fetch('/pizzacat/api/admin/delete_pizza_ingredient.php', {
            method: 'POST',
            body: formData
        })
            .then(res => res.json())
            .then(res => {
                if (res.success) {
                    alert("Ingredient deleted successfully!");
                    location.reload();
                } else {
                    alert("Delete failed: " + res.message);
                }
            })
            .catch(err => {
                console.error(err);
                alert("Error deleting ingredient.");
            });
    });

    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';
    editButton.setAttribute('data-ingredient-id', data.ingredient_id);

    editButton.addEventListener('click', () => {
        const newAmount = inputAmount.value;

        if (isNaN(newAmount)) {
            alert("Please provide a valid amount.");
            return;
        }

        const formData = new FormData();
        formData.append('pizza_id', pizza_id);
        formData.append('ingredient_id', data.ingredient_id);
        formData.append('amount', newAmount);

        fetch('/pizzacat/api/admin/edit_pizza_ingredient.php', {
            method: 'POST',
            body: formData
        })
            .then(res => res.json())
            .then(res => {
                if (res.success) {
                    alert("Ingredient amount updated!");
                    location.reload();
                } else {
                    alert("Update failed: " + res.message);
                }
            })
            .catch(err => {
                console.error(err);
                alert("Error updating ingredient.");
            });
    });

    buttonWrapper.appendChild(cancelButton);
    buttonWrapper.appendChild(deleteButton);
    buttonWrapper.appendChild(editButton);

    container.appendChild(labelAmount);
    container.appendChild(inputAmount);
    container.appendChild(buttonWrapper);

    document.body.appendChild(container);
}

function createPizzaEditContainer(data) {
    const old = document.querySelector('.pizzaIngredient-edit-container');
    if (old) old.remove();

    const container = document.createElement('div');
    container.classList.add('pizza-edit-container');
    container.style.display = 'flex';

    const labelPizzaName = document.createElement('label');
    labelPizzaName.setAttribute('for', 'pizza-name');
    labelPizzaName.textContent = `pizza name`;

    const inputPizzaName = document.createElement('input');
    inputPizzaName.type = 'text';
    inputPizzaName.id = 'pizza-name';
    inputPizzaName.value = data.pizza_name;

    const labelPizzaInfo = document.createElement('label');
    labelPizzaInfo.setAttribute('for', 'pizza-info');
    labelPizzaInfo.textContent = `pizza info`;

    const inputPizzaInfo = document.createElement('textarea');
    inputPizzaInfo.id = 'pizza-info';
    inputPizzaInfo.value = data.pizza_info;

    // Amount Label + Input
    const labelPrice = document.createElement('label');
    labelPrice.setAttribute('for', 'pizza-price');
    labelPrice.textContent = `price`;

    const inputPrice = document.createElement('input');
    inputPrice.type = 'number';
    inputPrice.id = 'pizza-price';
    inputPrice.value = data.price;


    const buttonWrapper = document.createElement('div');

    const cancelButton = document.createElement('button');
    cancelButton.textContent = 'Cancel';
    cancelButton.addEventListener('click', () => {
        container.remove();
    });


    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';

    editButton.addEventListener('click', () => {


        const formData = new FormData();
        formData.append('pizza_id', data.pizza_id);
        formData.append('pizza_name', inputPizzaName.value);
        formData.append('pizza_info', inputPizzaInfo.value);
        formData.append('price', inputPrice.value);

        fetch('/pizzacat/api/admin/edit_pizza_text.php', {
            method: 'POST',
            body: formData
        })
            .then(res => res.json())
            .then(res => {
                if (res.success) {
                    alert("pizza updated!");
                    location.reload();
                } else {
                    alert("Update failed: " + res.message);
                }
            })
            .catch(err => {
                console.error(err);
                alert("Error updating pizza.");
            });
    });

    buttonWrapper.appendChild(cancelButton);

    buttonWrapper.appendChild(editButton);

    container.appendChild(labelPizzaName);
    container.appendChild(inputPizzaName);
    container.appendChild(labelPizzaInfo);
    container.appendChild(inputPizzaInfo);
    container.appendChild(labelPrice);
    container.appendChild(inputPrice);
    container.appendChild(buttonWrapper);

    document.body.appendChild(container);
}


function createPizzaImageEditContainer(data) {
    const old = document.querySelector('.pizza-image-edit-container');
    if (old) old.remove();
    const container = document.createElement('div');
    container.classList.add('pizza-image-edit-container');

    const exampleImage = document.createElement("img");
    exampleImage.alt = "Preview";
    exampleImage.src = `../public/Assets/Pizzas/${data.pizza_image}`;
    exampleImage.style.maxWidth = '200px';
    exampleImage.style.marginBottom = '10px';

    const imageChangeButton = document.createElement("input");
    imageChangeButton.setAttribute('type', 'file');
    imageChangeButton.accept = "image/*";

    imageChangeButton.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (event) {
                exampleImage.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    const imageSubmitButton = document.createElement('button');
    imageSubmitButton.textContent = 'Change Image';

    imageSubmitButton.addEventListener('click', () => {
        const file = imageChangeButton.files[0];

        if (!file) {
            alert("Please select an image file to upload.");
            return;
        }

        const formData = new FormData();

        formData.append('pizza_id', data.pizza_id);
        formData.append('image', file);

        fetch('/pizzacat/api/admin/change_pizza_image.php', {
            method: 'POST',
            body: formData
        })
            .then(res => res.json())
            .then(res => {
                if (res.success) {
                    alert("Image uploaded successfully!");
                    location.reload();
                } else {
                    alert("Upload failed: " + res.message);
                }
            })
            .catch(err => {
                console.error(err);
                alert("Error uploading image.");
            });
    });

    const imageCanselButton = document.createElement('button');
    imageCanselButton.textContent = 'Cancel';
    imageCanselButton.addEventListener('click', () => {
        container.remove();
    })

    container.appendChild(exampleImage);
    container.appendChild(imageChangeButton);
    container.appendChild(imageSubmitButton);
    container.appendChild(imageCanselButton);


    document.body.appendChild(container);
}

const discountBtn = document.querySelector("fieldset button")
discountBtn.addEventListener('click', () => {
    const discount_name = document.querySelector('fieldset input[type="radio"]:checked');
    if (!discount_name) {
        alert("Please select a discount.");
        return;
    }

    const discount = discount_name.getAttribute("discount");
    const pizzaId = document.querySelector("fieldset").getAttribute("pizza_id");
    console.log(pizzaId)
    const formData = new FormData();
    formData.append('pizza_id', pizzaId);
    formData.append('discont_name', discount_name.value);
    formData.append('discount', discount);

    fetch('/pizzacat/api/admin/edit_pizza_discount.php', {
        method: 'POST',
        body: formData
    })
        .then(res => res.json())
        .then(res => {
            if (res.success) {
                alert("Discount updated!");
                location.reload();
            } else {
                alert("Update failed: " + res.message);
            }
        })
        .catch(err => {
            console.error(err);
            alert("Error updating discount.");
        });
});


function confirmAlert(message) {
    return new Promise((resolve) => {

        const existing = document.querySelector('.custom-confirm-alert');
        if (existing) existing.remove();

        const overlay = document.createElement('div');
        overlay.className = 'custom-confirm-alert';
        Object.assign(overlay.style, {
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.3)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 9999,
        });

        const box = document.createElement('div');
        Object.assign(box.style, {
            backgroundColor: '#D9D9D9',
            color: '#000000',
            padding: '20px 30px',
            borderRadius: '8px',
            boxShadow: '0 0 15px rgba(0,0,0,0.7)',
            maxWidth: '300px',
            textAlign: 'center',
            fontSize: '16px',
        });

        const msg = document.createElement('div');
        msg.textContent = message;
        msg.style.marginBottom = '20px';

        const btnContainer = document.createElement('div');
        btnContainer.style.display = 'flex';
        btnContainer.style.justifyContent = 'space-around';

        const cancelBtn = document.createElement('button');
        cancelBtn.textContent = 'Cansel';
        Object.assign(cancelBtn.style, {
            padding: '8px 20px',
            backgroundColor: '#777',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            color: '#fff',
        });
        cancelBtn.onclick = () => {
            document.body.removeChild(overlay);
            resolve(false);
        };

        const okBtn = document.createElement('button');
        okBtn.textContent = 'Sure';
        Object.assign(okBtn.style, {
            padding: '8px 20px',
            backgroundColor: '#FE9B02',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            color: '#fff',
        });
        okBtn.onclick = () => {
            document.body.removeChild(overlay);
            resolve(true);
        };

        btnContainer.appendChild(cancelBtn);
        btnContainer.appendChild(okBtn);
        box.appendChild(msg);
        box.appendChild(btnContainer);
        overlay.appendChild(box);
        document.body.appendChild(overlay);
    });
}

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


    document.body.appendChild(alertDiv);


    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

function get_data(query) {
    query = query.trim();

    if (query === "") {
        const pizzaTypeSelect = document.getElementById('pizzaType');
        pizzaTypeSelect.value = 'all';
        appendPizzas(PIZZAS);
        return;
    }

    const form = new FormData();
    form.append('search', query);

    const ajax = new XMLHttpRequest();
    ajax.onreadystatechange = function () {
        if (ajax.readyState === 4) {
            if (ajax.status === 200) {
                try {
                    const data = JSON.parse(ajax.responseText);
                    if (data.success && Array.isArray(data.pizzas)) {
                        const pizzaTypeSelect = document.getElementById('pizzaType');
                        pizzaTypeSelect.value = 'all';
                        appendPizzas(data.pizzas);
                    } else {
                        appendPizzas([]);
                    }
                } catch {

                    appendPizzas([]);
                }
            } else {
                console.error("Search failed:", ajax.status);
            }
        }
    };

    ajax.open('POST', '../api/admin/search_pizzas.php', true);
    ajax.send(form);
}

function appendPizzas(pizzasList) {
    const pizzasContainer = document.querySelector('.pizzas-container');
    pizzasContainer.innerHTML = "";
    pizzasList.forEach((pizza, index) => {
        let pizzaDiv = createPizzaElement(pizza);
        pizzasContainer.append(pizzaDiv)
    });
}

function togglePizzaDisplayBySelect() {
    const pizzaTypeSelect = document.getElementById('pizzaType');
    const selectedType = pizzaTypeSelect.value;
    const pizzasContainers = document.querySelectorAll('.pizza');

    if (selectedType != "all") {

        pizzasContainers.forEach(pizza => {
            const type = pizza.getAttribute('pizza_type');

            if (type === selectedType) {
                pizza.style.display = '';
            } else {
                pizza.style.display = 'none';
            }
        });
    } else {
        pizzasContainers.forEach(pizza => {

            pizza.style.display = 'flex';

        });
    }
}


document.getElementById('pizzaType').addEventListener('change', togglePizzaDisplayBySelect);


togglePizzaDisplayBySelect();
function togglePizzaDisplayByCategory() {
    const categorySelect = document.getElementById('pizzaCategory');
    const selectedCategory = categorySelect.value;
    const pizzasContainers = document.querySelectorAll('.pizza');

    if (selectedCategory !== "all") {
        pizzasContainers.forEach(pizza => {
            const category = pizza.getAttribute('pizza_category');

            if (category === selectedCategory) {
                pizza.style.display = '';
            } else {
                pizza.style.display = 'none';
            }
        });
    } else {
        pizzasContainers.forEach(pizza => {
            pizza.style.display = 'flex';
        });
    }
}

// Bind event listener
document.getElementById('pizzaCategory').addEventListener('change', togglePizzaDisplayByCategory);

// Initial call
togglePizzaDisplayByCategory();
