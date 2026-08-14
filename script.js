const productsContainer = document.getElementById("productsContainer");


// Fetch products from API
fetch("https://dummyjson.com/products")
    .then(response => response.json())
    .then(data => {

        // Remove loading message
        productsContainer.innerHTML = "";

        // Get products array
        const products = data.products;

        // Display every product
        products.forEach(product => {

            const card = document.createElement("div");

            card.classList.add("product-card");

            card.innerHTML = `
                <img 
                    src="${product.thumbnail}" 
                    alt="${product.title}"
                >

                <h2>${product.title}</h2>

                <div class="rating-price">
                    ⭐ ${product.rating}
                    |
                    $${product.price}
                </div>

                <div class="product-info">
                    <p>Availability: ${product.availabilityStatus}</p>

                    <p>Stock Left: ${product.stock}</p>

                    <p>Reviews: ${product.reviews.length}</p>
                </div>
            `;

            productsContainer.appendChild(card);
        });
    })

    .catch(error => {

        productsContainer.innerHTML = `
            <p class="loading">
                Failed to load products.
            </p>
        `;

        console.log("Error:", error);
    });