import { useEffect, useState } from "react"
import { fetProductList, fetchProductByCategory } from "../../services/productService"
import { fetCategoryList } from "../../services/categorieService"
import { Link } from "react-router-dom"


const Home = () => {

    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);

    useEffect(() => {
        getProdutcList();
        getCategoryList();
    }, [])

    const getProdutcList = async () => {
        const productsList = await fetProductList(10);
        setProducts(productsList.products);
    }

    const getCategoryList = async () => {
        const categories = await fetCategoryList(2);
        setCategories(categories.slice(0, 5));
    }

    const getProductByCategory = async (category) => {
        const data = await fetchProductByCategory(category)
        setProducts(data.products);
    }

    return (
        <>
            <main>
                <section className="hero-section">
                    <div className="container">
                        <div className="hero-panel row g-0 align-items-center overflow-hidden">
                            <div className="col-lg-6 hero-copy">
                                <div className="eyebrow"><span /> THE EVERYDAY COLLECTION</div>
                                <h1>Discover Your<br /><em>Next Favorite.</em></h1>
                                <p>Good things are meant to be discovered. Find the little luxuries and everyday essentials you'll love, all in one place.</p>
                                <div className="d-flex flex-wrap align-items-center gap-4">
                                    <button type="button" className="btn btn-primary shop-button">Shop Now <i className="bi bi-arrow-up-right ms-3" /></button>
                                    <span className="hero-caption"><i className="bi bi-patch-check-fill me-2" />Curated with care</span>
                                </div>
                                <div className="hero-proof"><div className="proof-stars">★★★★★</div><span><strong>4.9/5</strong> loved by our community</span></div>
                            </div>
                            <div className="col-lg-6 hero-image">
                                <img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&w=1200&q=85" alt="Shopping bags and everyday favorites" />
                                <div className="hero-image-label"><i className="bi bi-stars" /><div><strong>Find your happy</strong><small>Little things, big joy.</small></div></div>
                            </div>
                        </div>
                        <div className="hero-bottom d-flex justify-content-between"><span>MADE FOR YOUR EVERYDAY</span><span>SCROLL TO EXPLORE <i className="bi bi-arrow-down ms-2" /></span></div>
                    </div>
                </section>

                <section className="section-space category-section" id="categories">
                    <div className="container">
                        <div className="section-heading d-flex flex-wrap justify-content-between align-items-end gap-3">
                            <div><div className="section-kicker">A LITTLE BIT OF EVERYTHING</div><h2>Shop by category<span>.</span></h2><p>Whatever you're looking for, start here.</p></div>
                            <a className="text-link" href="#shop">Explore all categories <i className="bi bi-arrow-right ms-2" /></a>
                        </div>
                        <div className="row row-cols-1 row-cols-md-2 row-cols-xl-3 g-3">

                            {categories.map((category, index) => (
                                <div className="col" key={index} onClick={() => getProductByCategory(category)}>
                                    <a className="category-banner d-flex align-items-center" href="#shop">
                                        <span>0{index + 1}. {category}</span>
                                    </a>
                                </div>
                            ))}

                            <div className="col"><a className="category-banner d-flex align-items-center" href="#shop"><span>0{categories.length + 1}. Electronics</span></a></div>
                        </div>
                    </div>
                </section>

                <section className="section-space products-section" id="shop">
                    <div className="container">
                        <div className="section-heading d-flex flex-wrap justify-content-between align-items-end gap-3">
                            <div>
                                <div className="section-kicker">
                                    THE GOOD STUFF
                                </div>
                                <h2>Featured products<span>.</span></h2>
                                <p>Consider this your shortcut to something special.</p>
                            </div>
                            <Link className="text-link" to="/product-list">View all products <i className="bi bi-arrow-right ms-2" /></Link>
                        </div>
                        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">

                            {products.map((item, index) => {
                                return (
                                    <div key={index} className="col">
                                        <article className="card product-card">
                                            <div className="product-image">
                                                <img src={item.images[0]} alt="Everyday Wireless Headphones" />
                                                <span className="discount">-{item.discountPercentage}%</span>
                                                <button type="button" className="wishlist" aria-label="Add Everyday Wireless Headphones to wishlist">
                                                    <i className="bi bi-heart" />
                                                </button>
                                            </div>
                                            <div className="card-body">
                                                <div className="product-category" style={{ textTransform: "uppercase" }}>
                                                    {item.category}
                                                </div>
                                                <h3>{item.title}</h3>
                                                <p>{item.description}</p>
                                                <div className="rating">
                                                    {"★".repeat(Math.round(item.rating))}
                                                    <span>
                                                        ({item.stock})
                                                    </span>
                                                </div>
                                                <div className="product-bottom">
                                                    <div>
                                                        <strong>${item.price}</strong> <del>${Number(item.price + (item.price * item.discountPercentage / 100)).toFixed(2)}</del>
                                                    </div>
                                                    <button type="button" className="add-cart">
                                                        <i className="bi bi-bag-plus me-1" /> Add to Cart
                                                    </button>
                                                </div>
                                            </div>
                                        </article>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </section>

                <section className="section-space collections-section">
                    <div className="container">
                        <div className="section-heading"><div className="section-kicker">MORE TO LOVE</div><h2>A good place to start<span>.</span></h2><p>Fresh finds, familiar favorites, and a little something extra.</p></div>
                        <div className="row g-4">
                            <div className="col-md-4" id="best-sellers"><div className="collection-card collection-one"><span>THE CROWD FAVORITES</span><h3>Best Sellers</h3><p>The pieces everyone keeps coming back for.</p><a href="#shop">Discover the favorites <i className="bi bi-arrow-right ms-2" /></a></div></div>
                            <div className="col-md-4" id="new-arrivals"><div className="collection-card collection-two"><span>JUST LANDED</span><h3>New Arrivals</h3><p>Meet the newest additions to your wishlist.</p><a href="#shop">Explore what's new <i className="bi bi-arrow-right ms-2" /></a></div></div>
                            <div className="col-md-4" id="special-offers"><div className="collection-card collection-three"><span>A LITTLE TREAT FOR YOU</span><h3>Special Offers</h3><p>Good finds feel even better for less.</p><a href="#shop">See the offers <i className="bi bi-arrow-right ms-2" /></a></div></div>
                        </div>
                    </div>
                </section>

                <section className="section-space why-section" id="why-us">
                    <div className="container">
                        <div className="section-heading text-center"><div className="section-kicker">THE S-SHOP DIFFERENCE</div><h2>Why shop with us<span>?</span></h2><p>Good shopping should feel this simple.</p></div>
                        <div className="row g-4 text-center">
                            <div className="col-6 col-lg-3"><div className="benefit-icon"><i className="bi bi-truck" /></div><h3>Easy delivery</h3><p>Free shipping on orders over $75.</p></div>
                            <div className="col-6 col-lg-3"><div className="benefit-icon"><i className="bi bi-arrow-repeat" /></div><h3>Simple returns</h3><p>Easy returns for peace of mind.</p></div>
                            <div className="col-6 col-lg-3"><div className="benefit-icon"><i className="bi bi-shield-check" /></div><h3>Secure shopping</h3><p>Shop confidently, every time.</p></div>
                            <div className="col-6 col-lg-3"><div className="benefit-icon"><i className="bi bi-chat-heart" /></div><h3>Here for you</h3><p>Friendly support when you need it.</p></div>
                        </div>
                    </div>
                </section>

                <section className="newsletter-section">
                    <div className="container"><div className="newsletter-box row g-4 align-items-center"><div className="col-lg-6"><div className="section-kicker">A LITTLE NOTE FROM US</div><h2>Good things in your inbox<span>.</span></h2><p>Be the first to know about new arrivals, special offers, and the things we love.</p></div><div className="col-lg-6"><div className="newsletter-input"><label className="visually-hidden" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" placeholder="Your email address" /><button type="button">Subscribe <i className="bi bi-arrow-right ms-2" /></button></div><small>No spam, just the good stuff. Unsubscribe anytime.</small></div></div></div>
                </section>
            </main>
        </>
    )
}

export default Home
