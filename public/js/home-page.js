function openPopup(baseName) {
    currentPizzaBase = baseName;
    document.getElementById('popup').style.display = 'block';
    document.getElementById('popup-title').innerText = `Kies de maat van je ${baseName}`;

    const optionsContainer = document.getElementById('pizza-options');
    optionsContainer.innerHTML = ''; // Leegmaken bij nieuwe klik

    fetch(`/pizzacat/api/public/get_pizza_options.php?base=${encodeURIComponent(baseName)}`)
        .then(res => res.json())
        .then(data => {
            if (!data.success) {
                optionsContainer.innerText = 'Fout bij laden van opties: ' + data.error;
                return;
            }

            const select = document.createElement('select');
            select.name = 'pizza_name';
            select.id = 'pizza_name';

            data.pizzas.forEach(pizza => {
                const option = document.createElement('option');
                option.value = pizza.pizza_name;
                option.innerText = `${pizza.pizza_name} (€${pizza.price})`;
                select.appendChild(option);
            });

            optionsContainer.appendChild(select);
        })
        .catch(err => {
            console.error('Fout bij ophalen maten:', err);
            optionsContainer.innerText = 'Verbindingsfout.';
        });
}