import { useEffect, useState } from 'react';
import { fetCategoryList } from '../../../services/categorieService';
import { fetProductList, fetchProductByCategory } from '../../../services/productService';

function ProductList() {

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState("");

    useEffect(() => {
        getProdutcList();
        getCategoryList();
    }, [])

    const getProdutcList = async () => {
        const productsList = await fetProductList(6);
        setProducts(productsList.products);
    }

    const getCategoryList = async () => {
        const categories = await fetCategoryList(2);
        setCategories(categories);
    }

    const getProductByCategory = async (category) => {
        const data = await fetchProductByCategory(category)
        setProducts(data.products);
    }


    return (
        <main className="bg-light py-5">
            <div className="container">
                <div className="mb-4 mb-lg-5">
                    <p className="text-primary small fw-bold text-uppercase mb-2">Curated for your everyday</p>
                    <h1 className="fw-bold display-6 mb-2">Find your next favorite<span className="text-primary">.</span></h1>
                    <p className="text-secondary mb-0">Thoughtful finds, all in one place.</p>
                </div>

                <div className="row g-4">
                    <aside className="col-lg-3">
                        <div className="bg-white rounded-4 shadow-sm p-4">
                            <div className="d-flex align-items-center justify-content-between mb-4">
                                <h2 className="h5 fw-bold mb-0">Filters</h2>
                                <h6 onClick={() => { getProdutcList(); setSelectedCategory(""); }} className="text-primary mb-0 pointer">Clear Filter</h6>
                                {/* <i className="bi bi-sliders text-primary" aria-hidden="true" /> */}
                            </div>
                            <label className="form-label small fw-bold" htmlFor="product-category">Category</label>
                            <select className="form-select" id="product-category" value={selectedCategory} onChange={(e) => { setSelectedCategory(e.target.value); getProductByCategory(e.target.value); }} defaultValue="all">
                                <option value="" hidden>Select category</option>
                                {categories.map((category, index) => (
                                    <option key={index} value={category}>{category}</option>
                                ))}
                            </select>
                            <p className="text-secondary small mt-3 mb-0">Explore the things you love, your way.</p>
                        </div>
                    </aside>

                    <section className="col-lg-9" aria-labelledby="product-list-heading">
                        <div className="bg-white rounded-4 shadow-sm p-3 p-md-4 mb-4">
                            <div className="row g-3 align-items-center">
                                <div className="col-md-5">
                                    <h2 className="h5 fw-bold mb-1" id="product-list-heading">All products</h2>
                                    <p className="small text-secondary mb-0">Discover something special.</p>
                                </div>
                                <div className="col-md-7">
                                    <label className="visually-hidden" htmlFor="product-search">Search products</label>
                                    <div className="input-group">
                                        <span className="input-group-text bg-white border-end-0"><i className="bi bi-search text-secondary" aria-hidden="true" /></span>
                                        <input className="form-control border-start-0" id="product-search" type="search" placeholder="Search products..." disabled />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-4">

                            {products.map((item, index) => {
                                return (
                                    <div key={index} className="col">
                                        <article className="bg-white rounded-4 shadow-sm h-100 overflow-hidden">
                                            <div className="position-relative bg-primary-subtle">
                                                <img className="img-fluid w-100" src={item.images[0]} alt="Placeholder for Essence Mascara Lash Princess" />
                                                <span className="badge text-bg-light position-absolute top-0 start-0 m-3">7.17% OFF</span>
                                                <button className="btn btn-light rounded-circle position-absolute top-0 end-0 m-3" type="button" aria-label="Wishlist unavailable" disabled><i className="bi bi-heart" aria-hidden="true" /></button>
                                                <div className="position-absolute bottom-0 start-0 end-0 d-flex justify-content-between align-items-center p-3">
                                                    <button className="btn btn-light btn-sm rounded-circle" type="button" aria-label="Previous image unavailable" disabled><i className="bi bi-chevron-left" aria-hidden="true" /></button>
                                                    <span className="badge rounded-pill text-bg-light">1 / 3</span>
                                                    <button className="btn btn-light btn-sm rounded-circle" type="button" aria-label="Next image unavailable" disabled><i className="bi bi-chevron-right" aria-hidden="true" /></button>
                                                </div>
                                            </div>
                                            <div className="p-4">
                                                <p className="small text-primary fw-bold text-uppercase mb-2">{item.category}</p>
                                                <h3 className="h6 fw-bold">{item.name}</h3>
                                                <p className="small text-secondary">{item.description}</p>
                                                <div className="d-flex justify-content-between align-items-center"><strong className="fs-5">${item.price}</strong><span className="small text-warning-emphasis"><i className="bi bi-star-fill me-1" aria-hidden="true" />{item.rating}</span></div>
                                                <div className="d-flex justify-content-between align-items-center mt-3"><span className="badge text-bg-warning">Low Stock · 5 left</span><button className="btn btn-outline-primary btn-sm" type="button" disabled>Add to cart</button></div>
                                            </div>
                                        </article>
                                    </div>
                                )
                            })}

                        </div>

                        <nav className="d-flex justify-content-center mt-4" aria-label="Product pages">
                            <ul className="pagination mb-0">
                                <li className="page-item"><button className="page-link" type="button" disabled aria-label="Previous page"><i className="bi bi-chevron-left" aria-hidden="true" /></button></li>
                                <li className="page-item active" aria-current="page"><span className="page-link">1</span></li>
                                <li className="page-item"><button className="page-link" type="button" disabled>2</button></li>
                                <li className="page-item"><button className="page-link" type="button" disabled>3</button></li>
                                <li className="page-item"><button className="page-link" type="button" disabled aria-label="Next page"><i className="bi bi-chevron-right" aria-hidden="true" /></button></li>
                            </ul>
                        </nav>

                        {/* <section className="bg-white rounded-4 shadow-sm p-4 p-md-5 mt-5" aria-labelledby="product-details-heading">
                            <p className="small text-primary fw-bold text-uppercase mb-2">The details</p>
                            <h2 className="h4 fw-bold mb-3" id="product-details-heading">Essence Mascara Lash Princess</h2>
                            <p className="text-secondary">The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.</p>
                            <div className="row g-4 mt-1">
                                <div className="col-md-6">
                                    <h3 className="h6 fw-bold mb-3">Product specifications</h3>
                                    <dl className="row small mb-0">
                                        <dt className="col-6 text-secondary fw-normal">Product ID</dt><dd className="col-6 fw-semibold">1</dd>
                                        <dt className="col-6 text-secondary fw-normal">Brand</dt><dd className="col-6 fw-semibold">Essence</dd>
                                        <dt className="col-6 text-secondary fw-normal">Category</dt><dd className="col-6 fw-semibold">Beauty</dd>
                                        <dt className="col-6 text-secondary fw-normal">SKU</dt><dd className="col-6 fw-semibold">RCH45Q1A</dd>
                                        <dt className="col-6 text-secondary fw-normal">Weight</dt><dd className="col-6 fw-semibold">2</dd>
                                        <dt className="col-6 text-secondary fw-normal">Dimensions (W × H × D)</dt><dd className="col-6 fw-semibold">23.17 × 14.43 × 28.01</dd>
                                        <dt className="col-6 text-secondary fw-normal">Minimum order</dt><dd className="col-6 fw-semibold">24</dd>
                                        <dt className="col-6 text-secondary fw-normal">Tags</dt><dd className="col-6 fw-semibold">Beauty, Mascara</dd>
                                    </dl>
                                </div>
                                <div className="col-md-6">
                                    <h3 className="h6 fw-bold mb-3">Good to know</h3>
                                    <p className="small mb-3"><i className="bi bi-shield-check text-primary me-2" aria-hidden="true" /><strong>Warranty:</strong> 1 month warranty</p>
                                    <p className="small mb-3"><i className="bi bi-truck text-primary me-2" aria-hidden="true" /><strong>Shipping:</strong> Ships in 1 month</p>
                                    <p className="small mb-3"><i className="bi bi-arrow-repeat text-primary me-2" aria-hidden="true" /><strong>Returns:</strong> 30 days return policy</p>
                                    <p className="small mb-0"><i className="bi bi-box-seam text-primary me-2" aria-hidden="true" /><strong>Availability:</strong> Low Stock (5 remaining)</p>
                                </div>
                            </div>
                            <div className="border-top mt-4 pt-4">
                                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3"><h3 className="h6 fw-bold mb-0">Customer reviews</h3><span className="small text-warning-emphasis"><i className="bi bi-star-fill me-1" aria-hidden="true" />4.94 product rating</span></div>
                                <div className="row g-3">
                                    <div className="col-md-4"><div className="bg-light rounded-3 p-3 h-100"><p className="small text-warning-emphasis mb-2">★★☆☆☆</p><p className="small mb-2">“Very unhappy with my purchase!”</p><p className="small text-secondary mb-0">John Doe · May 23, 2024</p></div></div>
                                    <div className="col-md-4"><div className="bg-light rounded-3 p-3 h-100"><p className="small text-warning-emphasis mb-2">★★☆☆☆</p><p className="small mb-2">“Not as described!”</p><p className="small text-secondary mb-0">Nolan Gonzalez · May 23, 2024</p></div></div>
                                    <div className="col-md-4"><div className="bg-light rounded-3 p-3 h-100"><p className="small text-warning-emphasis mb-2">★★★★★</p><p className="small mb-2">“Very satisfied!”</p><p className="small text-secondary mb-0">Scarlett Wright · May 23, 2024</p></div></div>
                                </div>
                            </div>
                        </section> */}
                    </section>
                </div>
            </div>
        </main>
    )
}

export default ProductList
