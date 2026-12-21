const API_URL = import.meta.env.VITE_API_BASE_URL;


export const fetProductList = async (limit = 0) => {
    try {
        const response = await fetch(`${API_URL}/products?limit=${limit}`);
        if (!response.ok) {
            throw new Error('Failed to fetch products');
        }
        return await response.json();
    } catch (error) {
        console.error(error);
        return [];
    }
};


export const fetchProductByCategory = async (category) => {
    try {
        const response = await fetch(`${API_URL}products/category/${category}?limit=${10}`);
        if (!response.ok) {
            throw new Error('Failed to fetch products by category');
        }
        return await response.json();
    } catch (error) {
        console.error(error);
        return [];
    }
};