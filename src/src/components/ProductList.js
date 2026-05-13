export function ProductList(products, onAdd) {
    const container = document.getElementById("product-list");
    container.innerHTML = "";

    products.forEach((product) => {
        const card = document.createElement("div");
        card.className = "product-card";
        
        const discount = Math.floor(Math.random() * 20) + 5;
        const rating = product.rating || { rate: 4.5, count: 100 };

        card.innerHTML = `
            <div class="card-image">
                <img src="${product.image}" alt="${product.title}">
            </div>
            <div class="card-content">
                <span class="badge">Up to ${discount}% off</span>
                <a href="#" class="card-title">${product.title}</a>
                
                <div class="rating-row">
                    <div class="stars">
                        ${getStarSVG().repeat(5)}
                    </div>
                    <span class="rating-score">${rating.rate}</span>
                    <span class="rating-count">(${rating.count})</span>
                </div>

                <div class="features-list">
                    <div class="feature">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>Fast Delivery</span>
                    </div>
                </div>

                <div class="card-footer">
                    <span class="price">$${product.price}</span>
                    <button class="btn-primary add-btn">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                        </svg>
                        Add
                    </button>
                </div>
            </div>
        `;

        card.querySelector(".add-btn").addEventListener("click", () => {
            onAdd(product);
        });

        container.appendChild(card);
    });
}

function getStarSVG() {
    return `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" style="width: 14px; height: 14px;">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
    `;
}