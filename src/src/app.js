import { fetchProducts } from "./api/productApi.js";
import { getState, setState } from "./core/Store.js";
import { ProductList } from "./components/ProductList.js";
import { Cart } from "./components/Cart.js";
import { Newsletter } from "./components/Newsletter.js";

function render() {
    const { products, cart } = getState();

    ProductList(products, (product) => {
        const currentCart = getState().cart;
        setState({ cart: [...currentCart, product] });
        render();
    });

    Cart(cart, () => {
        alert(`Checkout berhasil! Total: $${cart.reduce((acc, item) => acc + item.price, 0).toFixed(2)}`);
        setState({ cart: [] });
        render();
    });
}

async function init() {
    try {
        console.log("Memulai loading data...");
        const data = await fetchProducts();
        console.log("Data berhasil dimuat:", data);

        setState({ products: data });
        render();

        Newsletter();
    } catch (error) {
        console.error("Gagal memuat produk:", error);
    }
}

init();
