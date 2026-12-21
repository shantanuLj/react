const API_URL = import.meta.env.VITE_API_BASE_URL;


export const fetProductList = async () => {
    try {
        const response = await fetch(`${API_URL}/products`);
        if (!response.ok) {
            throw new Error('Failed to fetch products');
        }
        return await response.json();
    } catch (error) {
        console.error(error);
        return [];
    }
};