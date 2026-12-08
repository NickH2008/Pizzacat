const sizeButton = document.querySelector('.edit-size-tag')
const sizeArea = document.querySelector('.edit-size-part')

const sauceButton = document.querySelector('.edit-sauce-tag')
const sauceArea = document.querySelector('.edit-sauce-part')

const ingredientButton = document.querySelector('.edit-ingredient-tag')
const ingredientArea = document.querySelector('.edit-ingredient-part')

function changePart(button, area) {
    button.addEventListener('click', () => {
        document.querySelectorAll('.edit-container div').forEach(e => {
            e.classList.remove('active')
        });
        document.querySelectorAll('.sections-control h2').forEach(e => {
            e.classList.remove('active')
        });

        button.classList.add("active");
        area.classList.add("active");
    });
}


changePart(sizeButton, sizeArea);
changePart(sauceButton, sauceArea);
changePart(ingredientButton, ingredientArea);

fetch('/pizzacat/api/public/get_all_size.php')
    .then(res => res.json())
    .then(data => {
        if (!data.success || !Array.isArray(data.size)) {
            throw new Error("Invalid response from server");
        }

        const sizeContainer = document.querySelector('.edit-size-part');
        data.size.forEach((sizeItem) => {
            const size = createSizeElement(sizeItem)
            sizeContainer.appendChild(size)
        });

    })
    .catch(err => {
        console.error('Failed to load sizes:', err);
    });

fetch('/pizzacat/api/public/get_all_sauces.php')
    .then(res => res.json())
    .then(data => {
        if (!data.success || !Array.isArray(data.sauces)) {
            throw new Error("Invalid response from server");
        }

        const sauceContainer = document.querySelector('.edit-sauce-part');
        data.sauces.forEach((sauce) => {

            const sauceItem = createSauceElement(sauce)
            sauceContainer.appendChild(sauceItem)
        });
    })
    .catch(err => {
        console.error('Failed to load sauces:', err);
    });


fetch('/pizzacat/api/public/get_all_ingredients.php')
    .then(res => res.json())
    .then(data => {
        if (!data.success || !Array.isArray(data.ingredient)) {
            throw new Error("Invalid response from server");
        }

        const ingredients = document.querySelector('.edit-ingredient-part');
        data.ingredient.forEach((ingredient) => {
            const ingredientContainer = createIngredientElement(ingredient)
            ingredients.appendChild(ingredientContainer)
        });
    })
    .catch(err => {
        console.error('Failed to load sizes:', err);
    });


//control element
function createSizeElement(sizeData) {
    const container = document.createElement('div');
    container.classList.add('size');

    // Image
    const image = document.createElement('img');
    image.src = 'Assets/admin_page_icon.png';
    image.alt = '';
    container.appendChild(image);

    // Size Info
    const sizeInfo = document.createElement('div');
    sizeInfo.classList.add('size-info');

    const nameSpan = document.createElement('span');
    let rawName = sizeData.size;
    let name = rawName.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    nameSpan.textContent = name;

    const priceSpan = document.createElement('span');
    priceSpan.classList.add('size-price');
    priceSpan.textContent = sizeData.price;

    sizeInfo.appendChild(nameSpan);
    sizeInfo.appendChild(priceSpan);
    container.appendChild(sizeInfo);

    // Edit Buttons
    const editsDiv = document.createElement('div');
    editsDiv.classList.add('edits');

    // Edit button
    const editButton = document.createElement('button');
    editButton.innerHTML = `
        <svg viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15.25 12.6665V15.8332C15.25 16.2531 15.0832 16.6558 14.7863 16.9528C14.4893 17.2497 14.0866 17.4165 13.6667 17.4165H2.58333C2.16341 17.4165 1.76068 17.2497 1.46375 16.9528C1.16681 16.6558 1 16.2531 1 15.8332V4.74984C1 4.32991 1.16681 3.92718 1.46375 3.63025C1.76068 3.33332 2.16341 3.1665 2.58333 3.1665H5.75"
                stroke="#686868" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M9.3125 12.508L16.8333 4.90801L13.5083 1.58301L5.9875 9.10384L5.75 12.6663L9.3125 12.508Z"
                stroke="#686868" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
    `;
    // Add event if needed: editButton.addEventListener('click', () => {})
    editButton.addEventListener('click', async () => {
        createSizeEditContainer(sizeData)
    });
    // Delete button
    const deleteButton = document.createElement('button');
    // deleteButton.setAttribute("size_id",sizeData.size_id)
    deleteButton.innerHTML = `
        <svg viewBox="0 0 21 23" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.25 10.375V17.125M12.75 10.375V17.125M1.5 5.875H19.5M3.75 5.875V18.25C3.75 20.114 5.26104 21.625 7.125 21.625H13.875C15.739 21.625 17.25 20.114 17.25 18.25V5.875H3.75ZM7.125 3.625C7.125 2.38236 8.13236 1.375 9.375 1.375H11.625C12.8677 1.375 13.875 2.38236 13.875 3.625V5.875H7.125V3.625Z"
                stroke="#686868" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
    `;
    // Add event if needed: deleteButton.addEventListener('click', () => {})
    deleteButton.addEventListener('click', async () => {
        const confirm = await confirmAlert("Are you sure you want to delete?");
        if (confirm) {
            console.log("deleted");
            const sizeId = sizeData.size_id;

            const formData = new FormData();
            formData.append("size_id", sizeId);

            fetch('/pizzacat/api/admin/delete_size.php', {
                method: 'POST',
                body: formData
            })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        console.log("Deleted:", data.message);
                        alert(data.message);
                        container.remove();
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
    editsDiv.appendChild(editButton);
    editsDiv.appendChild(deleteButton);
    container.appendChild(editsDiv);

    return container;
}

function createSauceElement(sauceData) {
    const container = document.createElement('div');
    container.classList.add('sauce');
    const imageFile = (sauceData.sauce_name === 'no_sauce') ? 'pizza_dough.png' : `${sauceData.sauce_name}.png`;
    const imgContainer = document.createElement('div');
    imgContainer.classList.add('sauce-image');
    // Image


    const img = document.createElement('img');

    if (sauceData.sauce_name === 'no_sauce') {
        img.src = `../public/Assets/customizePizza/pizza_dough.png`;
    } else {
        const basePath = '../public/Assets/customizePizza/';
        const extensions = ['png', 'jpg', 'jpeg', 'webp'];
        let found = false;

        for (let ext of extensions) {
            const testImg = new Image();
            testImg.src = `${basePath}${sauceData.sauce_name}.${ext}`;

            testImg.onload = function () {
                if (!found) {
                    found = true;
                    img.src = testImg.src;
                }
            };
        }
    }
    imgContainer.appendChild(img);
    container.appendChild(imgContainer);

    // Size Info
    const sizeInfo = document.createElement('div');
    sizeInfo.classList.add('sauce-info');

    const nameSpan = document.createElement('span');
    nameSpan.classList.add('sauce-name');
    nameSpan.textContent = sauceData.sauce_name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

    const priceSpan = document.createElement('span');
    priceSpan.classList.add('sauce-price');
    priceSpan.textContent = sauceData.price;

    sizeInfo.appendChild(nameSpan);
    sizeInfo.appendChild(priceSpan);
    container.appendChild(sizeInfo);

    // Edit Buttons
    const editsDiv = document.createElement('div');
    editsDiv.classList.add('edits');

    // Edit button
    const editButton = document.createElement('button');
    editButton.innerHTML = `
        <svg viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15.25 12.6665V15.8332C15.25 16.2531 15.0832 16.6558 14.7863 16.9528C14.4893 17.2497 14.0866 17.4165 13.6667 17.4165H2.58333C2.16341 17.4165 1.76068 17.2497 1.46375 16.9528C1.16681 16.6558 1 16.2531 1 15.8332V4.74984C1 4.32991 1.16681 3.92718 1.46375 3.63025C1.76068 3.33332 2.16341 3.1665 2.58333 3.1665H5.75"
                stroke="#686868" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M9.3125 12.508L16.8333 4.90801L13.5083 1.58301L5.9875 9.10384L5.75 12.6663L9.3125 12.508Z"
                stroke="#686868" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
    `;
    // Add event if needed: editButton.addEventListener('click', () => {})
    editButton.addEventListener('click', async () => {

    createSauceEditContainer(sauceData)

    });

    // Delete button
    const deleteButton = document.createElement('button');
    deleteButton.innerHTML = `
        <svg viewBox="0 0 21 23" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.25 10.375V17.125M12.75 10.375V17.125M1.5 5.875H19.5M3.75 5.875V18.25C3.75 20.114 5.26104 21.625 7.125 21.625H13.875C15.739 21.625 17.25 20.114 17.25 18.25V5.875H3.75ZM7.125 3.625C7.125 2.38236 8.13236 1.375 9.375 1.375H11.625C12.8677 1.375 13.875 2.38236 13.875 3.625V5.875H7.125V3.625Z"
                stroke="#686868" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
    `;
    deleteButton.addEventListener('click', async () => {
        const confirm = await confirmAlert("Are you sure you want to delete?");
        if (confirm) {
            console.log("deleted");
            const sauceId = sauceData.sauce_id;

            const formData = new FormData();
            formData.append("sauce_id", sauceId);

            fetch('/pizzacat/api/admin/delete_sauce.php', {
                method: 'POST',
                body: formData
            })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        console.log("Deleted:", data.message);
                        alert(data.message);
                        container.remove();
                    } else {
                        console.warn("Delete failed:", data.message);
                        alert(data.message);
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert("Error fetching sauce delete");
                });
        }
    });

    editsDiv.appendChild(editButton);
    editsDiv.appendChild(deleteButton);
    container.appendChild(editsDiv);

    return container;
}

function createIngredientElement(ingredientData) {
    const container = document.createElement('div');
    container.classList.add('ingredient');

    const bigImageContainer = document.createElement('div');
    bigImageContainer.classList.add('ingredient-image');

    const bigImg = document.createElement('img');
    const bigImgbasePath = '../public/Assets/customizePizza/';
    const bigImgextensions = ['png', 'jpg', 'jpeg', 'webp'];
    const bigImglabelText = ingredientData.ingredient_name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    let bigImgfound = false;

    bigImg.alt = bigImglabelText;
    bigImg.src = `${bigImgbasePath}placeholder.png`;

    for (let ext of bigImgextensions) {
        const testImg = new Image();
        testImg.src = `${bigImgbasePath}${ingredientData.ingredient_name}.${ext}`;
        testImg.onload = function () {
            if (!bigImgfound) {
                bigImgfound = true;
                bigImg.src = testImg.src;
            }
        };
    }

    bigImageContainer.appendChild(bigImg);
    container.appendChild(bigImageContainer);


    const info = document.createElement('div');
    info.classList.add('ingredient-info');

    const imgContainer = document.createElement('div');
    imgContainer.classList.add('ingredient-icon-image');

    // Image
    const img = document.createElement('img');
    const basePath = '../public/Assets/customizePizza/';
    const extensions = ['png', 'jpg', 'jpeg', 'webp'];
    const labelText = ingredientData.ingredient_name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    let found = false;

    img.alt = labelText;
    img.src = `${basePath}placeholder.png`;

    for (let ext of extensions) {
        const testImg = new Image();
        testImg.src = `${basePath}${ingredientData.ingredient_name}_icon.${ext}`;
        testImg.onload = function () {
            if (!found) {
                found = true;
                img.src = testImg.src;
            }
        };
    }

    imgContainer.appendChild(img);
    info.appendChild(imgContainer)


    // Info


    const nameSpan = document.createElement('span');
    nameSpan.classList.add('ingredient-name');
    nameSpan.textContent = labelText;

    const priceSpan = document.createElement('span');
    priceSpan.classList.add('ingredient-price');
    priceSpan.textContent = `€${ingredientData.price}`;

    info.appendChild(nameSpan);
    info.appendChild(priceSpan);


    // Edit buttons
    const editsDiv = document.createElement('div');
    editsDiv.classList.add('edits');

    // Edit button
    const editButton = document.createElement('button');
    editButton.innerHTML = `
        <svg viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15.25 12.6665V15.8332C15.25 16.2531 15.0832 16.6558 14.7863 16.9528C14.4893 17.2497 14.0866 17.4165 13.6667 17.4165H2.58333C2.16341 17.4165 1.76068 17.2497 1.46375 16.9528C1.16681 16.6558 1 16.2531 1 15.8332V4.74984C1 4.32991 1.16681 3.92718 1.46375 3.63025C1.76068 3.33332 2.16341 3.1665 2.58333 3.1665H5.75"
                stroke="#686868" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            <path d="M9.3125 12.508L16.8333 4.90801L13.5083 1.58301L5.9875 9.10384L5.75 12.6663L9.3125 12.508Z"
                stroke="#686868" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
    `;
 editButton.addEventListener('click', () => {
     createIngredientEditContainer(ingredientData)
 });

    // Delete button
    const deleteButton = document.createElement('button');
    deleteButton.innerHTML = `
        <svg viewBox="0 0 21 23" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.25 10.375V17.125M12.75 10.375V17.125M1.5 5.875H19.5M3.75 5.875V18.25C3.75 20.114 5.26104 21.625 7.125 21.625H13.875C15.739 21.625 17.25 20.114 17.25 18.25V5.875H3.75ZM7.125 3.625C7.125 2.38236 8.13236 1.375 9.375 1.375H11.625C12.8677 1.375 13.875 2.38236 13.875 3.625V5.875H7.125V3.625Z"
                stroke="#686868" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
    `;
    deleteButton.addEventListener('click', async () => {
        const confirmDelete = await confirmAlert("Are you sure you want to delete?");
        if (confirmDelete) {
            const ingredientId = ingredientData.ingredient_id;
            const formData = new FormData();
            formData.append("ingredient_id", ingredientId);

            fetch('/pizzacat/api/admin/delete_ingredient.php', {
                method: 'POST',
                body: formData
            })
                .then(response => response.json())
                .then(data => {
                    if (data.success) {
                        alert(data.message);
                        container.remove();
                    } else {
                        alert(data.message || "Failed to delete ingredient");
                    }
                })
                .catch(error => {
                    console.error('Error:', error);
                    alert("Error deleting ingredient");
                });
        }
    });


    editsDiv.appendChild(editButton);
    editsDiv.appendChild(deleteButton);

    info.appendChild(editsDiv);
    container.appendChild(info);


    return container;
}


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


function createSizeEditContainer(data) {

    const old = document.querySelector('.size-edit-container');
    if (old) old.remove();

    const container = document.createElement('div');
    container.classList.add('size-edit-container');
    container.style.display = 'flex';

    // Size Name Label + Input
    const labelName = document.createElement('label');
    labelName.setAttribute('for', 'size-name');
    labelName.textContent = 'Size Name';

    const inputName = document.createElement('input');
    inputName.type = 'text';
    inputName.id = 'size-name';
    inputName.value = data.size;

    // Size Price Label + Input
    const labelPrice = document.createElement('label');
    labelPrice.setAttribute('for', 'size-price');
    labelPrice.textContent = 'Size Price';

    const inputPrice = document.createElement('input');
    inputPrice.type = 'number';
    inputPrice.id = 'size-price';
    inputPrice.value = data.price;


    const buttonWrapper = document.createElement('div');

    const cancelButton = document.createElement('button');
    cancelButton.textContent = 'Cancel';
    cancelButton.addEventListener('click', () => {
        container.remove(); // 直接移除弹窗
    });

    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';
    editButton.setAttribute('data-size-id', data.size_id);

    editButton.addEventListener('click', () => {
        const newName = inputName.value.trim();
        const newPrice = inputPrice.value;

        if (!newName || isNaN(newPrice)) {
            alert("Please provide valid name and price.");
            return;
        }

        const formData = new FormData();
        formData.append('size_id', data.size_id);
        formData.append('size', newName);
        formData.append('price', newPrice);

        fetch('/pizzacat/api/admin/edit_size.php', {
            method: 'POST',
            body: formData
        })
            .then(res => res.json())
            .then(res => {
                if (res.success) {
                    alert("Size updated successfully!");
                    location.reload();
                } else {
                    alert("Update failed: " + res.message);
                }
            })
            .catch(err => {
                console.error(err);
                alert("Error updating size.");
            });
    });

    buttonWrapper.appendChild(cancelButton);
    buttonWrapper.appendChild(editButton);

    container.appendChild(labelName);
    container.appendChild(inputName);
    container.appendChild(labelPrice);
    container.appendChild(inputPrice);
    container.appendChild(buttonWrapper);

    document.body.appendChild(container);
}
function createSauceEditContainer(data) {
    const old = document.querySelector('.sauce-edit-container');
    if (old) old.remove();

    const container = document.createElement('div');
    container.classList.add('sauce-edit-container');
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.gap = '8px';


    const exampleImage = document.createElement("img");

    exampleImage.alt = "Preview";


    if (data.sauce_name === 'no_sauce') {
        exampleImage.src = `../public/Assets/customizePizza/pizza_dough.png`;
    } else {
        const basePath = '../public/Assets/customizePizza/';
        const extensions = ['png', 'jpg', 'jpeg', 'webp'];
        let found = false;

        for (let ext of extensions) {
            const testImg = new Image();
            testImg.src = `${basePath}${data.sauce_name}.${ext}`;

            testImg.onload = function () {
                if (!found) {
                    found = true;
                    exampleImage.src = testImg.src;
                }
            };
        }
    }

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
        formData.append('sauce_name', data.sauce_name); // still needed to identify which sauce
        formData.append('image', file);

        fetch('/pizzacat/api/admin/change_sauce_image.php', {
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






    // Sauce Name Label + Input
    const labelName = document.createElement('label');
    labelName.setAttribute('for', 'sauce-name');
    labelName.textContent = 'Sauce Name';

    const inputName = document.createElement('input');
    inputName.type = 'text';
    inputName.id = 'sauce-name';
    inputName.value = data.sauce_name;

    // Sauce Price Label + Input
    const labelPrice = document.createElement('label');
    labelPrice.setAttribute('for', 'sauce-price');
    labelPrice.textContent = 'Sauce Price';

    const inputPrice = document.createElement('input');
    inputPrice.type = 'number';
    inputPrice.id = 'sauce-price';
    inputPrice.value = data.price;

    const buttonWrapper = document.createElement('div');
    buttonWrapper.style.display = 'flex';
    buttonWrapper.style.gap = '8px';

    const cancelButton = document.createElement('button');
    cancelButton.textContent = 'Cancel';
    cancelButton.addEventListener('click', () => {
        container.remove();
    });

    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';
    editButton.setAttribute('data-sauce-id', data.sauce_id); // Optional

    editButton.addEventListener('click', () => {
        const newName = inputName.value.trim();
        const newPrice = inputPrice.value;

        if (!newName || isNaN(newPrice)) {
            alert("Please provide valid name and price.");
            return;
        }

        const formData = new FormData();
        formData.append('sauce_id', data.sauce_id);
        formData.append('sauce_name', newName);
        formData.append('price', newPrice);

        fetch('/pizzacat/api/admin/edit_sauce.php', {
            method: 'POST',
            body: formData
        })
            .then(res => res.json())
            .then(res => {
                if (res.success) {
                    alert("Sauce updated successfully!");
                    location.reload();
                } else {
                    alert("Update failed: " + res.message);
                }
            })
            .catch(err => {
                console.error(err);
                alert("Error updating sauce.");
            });
    });

    buttonWrapper.appendChild(cancelButton);
    buttonWrapper.appendChild(editButton);

    container.appendChild(exampleImage);
    container.appendChild(imageChangeButton);
    container.appendChild(imageSubmitButton);

    container.appendChild(labelName);
    container.appendChild(inputName);
    container.appendChild(labelPrice);
    container.appendChild(inputPrice);
    container.appendChild(buttonWrapper);

    document.body.appendChild(container);
}

function createIngredientEditContainer(data) {
    const old = document.querySelector('.ingredient-edit-container');
    if (old) old.remove();

    const container = document.createElement('div');
    container.classList.add('ingredient-edit-container');
    container.style.display = 'flex';
    container.style.gap = '16px';

    // === Left side: main image + inputs ===
    const leftContainer = document.createElement('div');
    leftContainer.style.display = 'flex';
    leftContainer.style.flexDirection = 'column';
    leftContainer.style.gap = '8px';
    leftContainer.classList.add('ingredient-edit-left-container');

    // === Main ingredient image ===
    const exampleImage = document.createElement("img");
    exampleImage.alt = "Preview";

    const basePath = '../public/Assets/customizePizza/';
    const extensions = ['png', 'jpg', 'jpeg', 'webp'];
    let found = false;

    for (let ext of extensions) {
        const testImg = new Image();
        testImg.src = `${basePath}${data.ingredient_name}_icon.${ext}`;
        testImg.onload = function () {
            if (!found) {
                found = true;
                exampleImage.src = testImg.src;
            }
        };
    }

    const imageChangeButton = document.createElement("input");
    imageChangeButton.type = 'file';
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
    imageSubmitButton.textContent = 'Change Icon';
    imageSubmitButton.addEventListener('click', () => {
        const file = imageChangeButton.files[0];
        if (!file) {
            alert("Please select an image file to upload.");
            return;
        }

        const formData = new FormData();
        formData.append('ingredient_name', data.ingredient_name);
        formData.append('image', file);

        fetch('/pizzacat/api/admin/change_ingredient_icon_image.php', {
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

    // === Inputs for name and price ===
    const labelName = document.createElement('label');
    labelName.textContent = 'Ingredient Name';

    const inputName = document.createElement('input');
    inputName.type = 'text';
    inputName.value = data.ingredient_name;

    const labelPrice = document.createElement('label');
    labelPrice.textContent = 'Ingredient Price';

    const inputPrice = document.createElement('input');
    inputPrice.type = 'number';
    inputPrice.value = data.price;

    const buttonWrapper = document.createElement('div');
    buttonWrapper.classList.add('ingredient-edit');
    buttonWrapper.style.display = 'flex';
    buttonWrapper.style.gap = '8px';

    const cancelButton = document.createElement('button');
    cancelButton.textContent = 'Cancel';
    cancelButton.addEventListener('click', () => {
        container.remove();
    });

    const editButton = document.createElement('button');
    editButton.textContent = 'Edit';
    editButton.addEventListener('click', () => {
        const newName = inputName.value.trim();
        const newPrice = inputPrice.value;
        if (!newName || isNaN(newPrice)) {
            alert("Please provide valid name and price.");
            return;
        }

        const formData = new FormData();
        formData.append('ingredient_id', data.ingredient_id);
        formData.append('ingredient_name', newName);
        formData.append('price', newPrice);

        fetch('/pizzacat/api/admin/edit_ingredient.php', {
            method: 'POST',
            body: formData
        })
            .then(res => res.json())
            .then(res => {
                if (res.success) {
                    alert("Ingredient updated successfully!");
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
    buttonWrapper.appendChild(editButton);

    leftContainer.appendChild(exampleImage);
    leftContainer.appendChild(imageChangeButton);
    leftContainer.appendChild(imageSubmitButton);
    leftContainer.appendChild(labelName);
    leftContainer.appendChild(inputName);
    leftContainer.appendChild(labelPrice);
    leftContainer.appendChild(inputPrice);
    leftContainer.appendChild(buttonWrapper);

    // === Right side: ICON image only ===
    const rightContainer = document.createElement('div');
    rightContainer.style.display = 'flex';
    rightContainer.style.flexDirection = 'column';
    rightContainer.style.gap = '8px';
    rightContainer.classList.add('ingredient-edit-right-container');

    const exampleIconImage = document.createElement("img");
    exampleIconImage.alt = "Icon Preview";

    let iconFound = false;
    for (let ext of extensions) {
        const iconImg = new Image();
        iconImg.src = `${basePath}${data.ingredient_name}.${ext}`;
        iconImg.onload = function () {
            if (!iconFound) {
                iconFound = true;
                exampleIconImage.src = iconImg.src;
            }
        };
    }

    const iconImageChangeButton = document.createElement("input");
    iconImageChangeButton.type = 'file';
    iconImageChangeButton.accept = "image/*";

    iconImageChangeButton.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (event) {
                exampleIconImage.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    const iconImageSubmitButton = document.createElement('button');
    iconImageSubmitButton.textContent = 'Change Image';

    iconImageSubmitButton.addEventListener('click', () => {
        const file = iconImageChangeButton.files[0];
        if (!file) {
            alert("Please select an icon image file to upload.");
            return;
        }

        const formData = new FormData();
        formData.append('ingredient_name', data.ingredient_name);
        formData.append('image', file);

        fetch('/pizzacat/api/admin/change_ingredient_image.php', {
            method: 'POST',
            body: formData
        })
            .then(res => res.json())
            .then(res => {
                if (res.success) {
                    alert("Icon image uploaded successfully!");
                    location.reload();
                } else {
                    alert("Upload failed: " + res.message);
                }
            })
            .catch(err => {
                console.error(err);
                alert("Error uploading icon image.");
            });
    });

    rightContainer.appendChild(exampleIconImage);
    rightContainer.appendChild(iconImageChangeButton);
    rightContainer.appendChild(iconImageSubmitButton);

    container.appendChild(leftContainer);
    container.appendChild(rightContainer);

    document.body.appendChild(container);
}



