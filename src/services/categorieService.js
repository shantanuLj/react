const API_URL = import.meta.env.VITE_API_BASE_URL;


export const fetCategoryList = async (limit = 0) => {
    try {
        const response = await fetch(`${API_URL}/products/category-list?limit=${limit}`);
        if (!response.ok) {
            throw new Error('Failed to fetch categories');
        }
        return await response.json();
    } catch (error) {
        console.error(error);
        return [];
    }
};