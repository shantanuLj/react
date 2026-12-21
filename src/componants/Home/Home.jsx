import { useEffect, useState } from "react"
import { fetProductList } from "../../services/productService"
import { fetCategoryList } from "../../services/categorieService"


const Home = () => {

    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);

    useEffect(() => {
        getProdutcList();
        getCategoryList();
    }, [])

    const getProdutcList = async () => {
        const products = await fetProductList();
        setProducts(products);
    }

    const getCategoryList = async () => {
        const categories = await fetCategoryList(2);
        setCategories(categories.slice(0, 7));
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
                        <div className="row row-cols-2 row-cols-md-4 row-cols-xl-7 g-3">

                            {categories.map((category, index) => (
                                <div className="col" key={index}>
                                    <a className="card category-card" href="#shop">
                                        <img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=400&q=80" alt="" />
                                        <div className="card-body">
                                            <h3>{category}</h3>
                                            <span>Explore <i className="bi bi-arrow-up-right" /></span>
                                        </div>
                                    </a>
                                </div>
                            ))}

                            <div className="col"><a className="card category-card" href="#shop"><img src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=400&q=80" alt="" /><div className="card-body"><h3>Electronics</h3><span>Explore <i className="bi bi-arrow-up-right" /></span></div></a></div>
                            {/* <div className="col"><a className="card category-card" href="#shop"><img src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=400&q=80" alt="" /><div className="card-body"><h3>Fashion</h3><span>Explore <i className="bi bi-arrow-up-right" /></span></div></a></div>
                            <div className="col"><a className="card category-card" href="#shop"><img src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=400&q=80" alt="" /><div className="card-body"><h3>Men's Clothing</h3><span>Explore <i className="bi bi-arrow-up-right" /></span></div></a></div>
                            <div className="col"><a className="card category-card" href="#shop"><img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=400&q=80" alt="" /><div className="card-body"><h3>Women's Clothing</h3><span>Explore <i className="bi bi-arrow-up-right" /></span></div></a></div>
                            <div className="col"><a className="card category-card" href="#shop"><img src="https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=400&q=80" alt="" /><div className="card-body"><h3>Home &amp; Kitchen</h3><span>Explore <i className="bi bi-arrow-up-right" /></span></div></a></div>
                            <div className="col"><a className="card category-card" href="#shop"><img src="https://images.unsplash.com/photo-1523779917675-b6ed3a42a561?auto=format&fit=crop&w=400&q=80" alt="" /><div className="card-body"><h3>Accessories</h3><span>Explore <i className="bi bi-arrow-up-right" /></span></div></a></div>
                            <div className="col"><a className="card category-card" href="#shop"><img src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=400&q=80" alt="" /><div className="card-body"><h3>Beauty &amp; Personal Care</h3><span>Explore <i className="bi bi-arrow-up-right" /></span></div></a></div> */}
                        </div>
                    </div>
                </section>

                <section className="section-space products-section" id="shop">
                    <div className="container">
                        <div className="section-heading d-flex flex-wrap justify-content-between align-items-end gap-3">
                            <div><div className="section-kicker">THE GOOD STUFF</div><h2>Featured products<span>.</span></h2><p>Consider this your shortcut to something special.</p></div>
                            <a className="text-link" href="#best-sellers">View all products <i className="bi bi-arrow-right ms-2" /></a>
                        </div>
                        <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
                            <div className="col"><article className="card product-card"><div className="product-image"><img src="https://placehold.co/600x700/e7edf5/7389a5?text=s-shop" alt="Everyday Wireless Headphones" /><span className="discount">-25%</span><button type="button" className="wishlist" aria-label="Add Everyday Wireless Headphones to wishlist"><i className="bi bi-heart" /></button></div><div className="card-body"><div className="product-category">ELECTRONICS</div><h3>Everyday Wireless Headphones</h3><p>Sound that moves with you.</p><div className="rating">★★★★★ <span>(124)</span></div><div className="product-bottom"><div><strong>$59.00</strong> <del>$79.00</del></div><button type="button" className="add-cart"><i className="bi bi-bag-plus me-1" /> Add to Cart</button></div></div></article></div>
                            <div className="col"><article className="card product-card"><div className="product-image"><img src="https://placehold.co/600x700/e7edf5/7389a5?text=s-shop" alt="The Everyday Tote" /><span className="discount">-20%</span><button type="button" className="wishlist" aria-label="Add The Everyday Tote to wishlist"><i className="bi bi-heart" /></button></div><div className="card-body"><div className="product-category">ACCESSORIES</div><h3>The Everyday Tote</h3><p>A little room for everything.</p><div className="rating">★★★★★ <span>(89)</span></div><div className="product-bottom"><div><strong>$32.00</strong> <del>$40.00</del></div><button type="button" className="add-cart"><i className="bi bi-bag-plus me-1" /> Add to Cart</button></div></div></article></div>
                            <div className="col"><article className="card product-card"><div className="product-image"><img src="https://placehold.co/600x700/e7edf5/7389a5?text=s-shop" alt="Essential Ceramic Mug" /><span className="discount">-15%</span><button type="button" className="wishlist" aria-label="Add Essential Ceramic Mug to wishlist"><i className="bi bi-heart" /></button></div><div className="card-body"><div className="product-category">HOME &amp; KITCHEN</div><h3>Essential Ceramic Mug</h3><p>Make every morning a ritual.</p><div className="rating">★★★★★ <span>(76)</span></div><div className="product-bottom"><div><strong>$17.00</strong> <del>$20.00</del></div><button type="button" className="add-cart"><i className="bi bi-bag-plus me-1" /> Add to Cart</button></div></div></article></div>
                            <div className="col"><article className="card product-card"><div className="product-image"><img src="https://placehold.co/600x700/e7edf5/7389a5?text=s-shop" alt="Cloud Soft Cotton Tee" /><span className="discount">-30%</span><button type="button" className="wishlist" aria-label="Add Cloud Soft Cotton Tee to wishlist"><i className="bi bi-heart" /></button></div><div className="card-body"><div className="product-category">FASHION</div><h3>Cloud Soft Cotton Tee</h3><p>The perfect wear-everywhere tee.</p><div className="rating">★★★★★ <span>(203)</span></div><div className="product-bottom"><div><strong>$28.00</strong> <del>$40.00</del></div><button type="button" className="add-cart"><i className="bi bi-bag-plus me-1" /> Add to Cart</button></div></div></article></div>
                            <div className="col"><article className="card product-card"><div className="product-image"><img src="https://placehold.co/600x700/e7edf5/7389a5?text=s-shop" alt="Daily Glow Skin Set" /><span className="discount">-20%</span><button type="button" className="wishlist" aria-label="Add Daily Glow Skin Set to wishlist"><i className="bi bi-heart" /></button></div><div className="card-body"><div className="product-category">BEAUTY &amp; CARE</div><h3>Daily Glow Skin Set</h3><p>A little self-care, every day.</p><div className="rating">★★★★★ <span>(98)</span></div><div className="product-bottom"><div><strong>$36.00</strong> <del>$45.00</del></div><button type="button" className="add-cart"><i className="bi bi-bag-plus me-1" /> Add to Cart</button></div></div></article></div>
                            <div className="col"><article className="card product-card"><div className="product-image"><img src="https://placehold.co/600x700/e7edf5/7389a5?text=s-shop" alt="Classic Everyday Watch" /><span className="discount">-25%</span><button type="button" className="wishlist" aria-label="Add Classic Everyday Watch to wishlist"><i className="bi bi-heart" /></button></div><div className="card-body"><div className="product-category">ACCESSORIES</div><h3>Classic Everyday Watch</h3><p>A timeless finishing touch.</p><div className="rating">★★★★★ <span>(142)</span></div><div className="product-bottom"><div><strong>$75.00</strong> <del>$100.00</del></div><button type="button" className="add-cart"><i className="bi bi-bag-plus me-1" /> Add to Cart</button></div></div></article></div>
                            <div className="col"><article className="card product-card"><div className="product-image"><img src="https://placehold.co/600x700/e7edf5/7389a5?text=s-shop" alt="Linen Blend Shirt" /><span className="discount">-18%</span><button type="button" className="wishlist" aria-label="Add Linen Blend Shirt to wishlist"><i className="bi bi-heart" /></button></div><div className="card-body"><div className="product-category">MEN'S CLOTHING</div><h3>Linen Blend Shirt</h3><p>Easy style for every day.</p><div className="rating">★★★★★ <span>(61)</span></div><div className="product-bottom"><div><strong>$41.00</strong> <del>$50.00</del></div><button type="button" className="add-cart"><i className="bi bi-bag-plus me-1" /> Add to Cart</button></div></div></article></div>
                            <div className="col"><article className="card product-card"><div className="product-image"><img src="https://placehold.co/600x700/e7edf5/7389a5?text=s-shop" alt="Relaxed Knit Cardigan" /><span className="discount">-20%</span><button type="button" className="wishlist" aria-label="Add Relaxed Knit Cardigan to wishlist"><i className="bi bi-heart" /></button></div><div className="card-body"><div className="product-category">WOMEN'S CLOTHING</div><h3>Relaxed Knit Cardigan</h3><p>Comfort looks good on you.</p><div className="rating">★★★★★ <span>(117)</span></div><div className="product-bottom"><div><strong>$48.00</strong> <del>$60.00</del></div><button type="button" className="add-cart"><i className="bi bi-bag-plus me-1" /> Add to Cart</button></div></div></article></div>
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
