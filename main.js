const API_URL = 'https://dummyjson.com/carts';

const container = document.querySelector('.container');

async function fetchAndDisplayCarts() {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        
        if (!data || !data.carts || data.carts.length === 0) {
            container.innerHTML = '<p>لا توجد بيانات لعرضها.</p>';
            return;
        }

        data.carts.forEach(cart => {
            const cartCard = document.createElement('div');
            cartCard.classList.add('cart-card');

            let productsHTML = '';
            cart.products.forEach(product => {
                productsHTML += `
                    <li class="product-item">
                        <h4>${product.title}</h4>
                        <p><strong>السعر:</strong> $${product.price}</p>
                        <p><strong>الكمية:</strong> ${product.quantity}</p>
                        <p><strong>الإجمالي:</strong> $${product.total}</p>
                    </li>
                `;
            });

            cartCard.innerHTML = `
                <h3>cart #${cart.id}</h3>
                <div class="cart-info">
                    <p><strong>المستخدم:</strong> ${cart.userId}</p>
                    <p><strong>إجمالي السعر:</strong> $${cart.total}</p>
                    <p><strong>السعر بعد الخصم:</strong> $${cart.discountedTotal}</p>
                </div>
                <ul class="products-list">
                    <h4>المنتجات:</h4>
                    ${productsHTML}
                </ul>
            `;
            
            container.appendChild(cartCard);
        });

    } catch (error) {
        console.error('error', error);
        container.innerHTML = '<p>error</p>';
    }
}

fetchAndDisplayCarts();