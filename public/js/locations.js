fetch('/pizzacat/api/public/get_all_locations.php')
    .then(res => res.json())
    .then(data => {
        if (!data.success || !Array.isArray(data.locations)) {
            throw new Error("Invalid response from server");
        }

        const locationSet = document.querySelector('.locations');

        data.locations.forEach((location, index) => {
            const locationElement = createLocationElement(location);

            if (index === 0) {
                locationElement.classList.add("active");
                document.querySelector('.map iframe').src = location.resturant_map;
            }

            locationSet.appendChild(locationElement);
        });
    })
    .catch(err => {
        console.error('Failed to load locations:', err);
    });

function createLocationElement(location) {
    const locationDiv = document.createElement("div");
    locationDiv.className = "location";
    locationDiv.setAttribute('map', location.resturant_map);

    const title = document.createElement("h2");
    title.textContent = location.restaurant_name;

    const streetP = document.createElement("p");
    streetP.textContent = location.restaurant_address;

    const postcodeP = document.createElement("p");
    postcodeP.textContent = location.restaurant_postcode;

    const link = document.createElement("a");
    link.textContent = "check";
    link.href = location.resturant_map || "#";
    link.target = "_blank";

    locationDiv.appendChild(title);
    locationDiv.appendChild(streetP);
    locationDiv.appendChild(postcodeP);
    locationDiv.appendChild(link);


    locationDiv.addEventListener("click", () => {
        document.querySelectorAll('.location').forEach(el => el.classList.remove("active"));
        locationDiv.classList.add("active");
        document.querySelector('.map iframe').src = location.resturant_map;
    });

    return locationDiv;
}
