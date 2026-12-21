import React from 'react'

function Footer() {
    return (
        <>

            <div className="site-footer" id="contact">
                <div className="container">
                    <div className="row gy-5">
                        <div className="col-lg-4 col-md-6"><a className="brand footer-brand" href="/">s<span>-</span>shop<span className="brand-dot">.</span></a><p className="footer-description">Thoughtfully chosen finds for the little moments that make every day a little better.</p><div className="social-links"><a href="#!" aria-label="Instagram"><i className="bi bi-instagram" /></a><a href="#!" aria-label="Facebook"><i className="bi bi-facebook" /></a><a href="#!" aria-label="Pinterest"><i className="bi bi-pinterest" /></a><a href="#!" aria-label="YouTube"><i className="bi bi-youtube" /></a></div></div>
                        <div className="col-6 col-lg-2 col-md-3"><h2>Quick Links</h2><a href="/">Home</a><a href="/#shop">Shop</a><a href="/#categories">Categories</a><a href="/#why-us">About Us</a></div>
                        <div className="col-6 col-lg-2 col-md-3"><h2>Customer Support</h2><a href="#!">Help Center</a><a href="#!">Shipping &amp; Delivery</a><a href="#!">Returns &amp; Exchanges</a><a href="#!">FAQs</a></div>
                        <div className="col-lg-4 col-md-6"><h2>Get in touch</h2><p><i className="bi bi-envelope me-2" /> hello@s-shop.com</p><p><i className="bi bi-telephone me-2" /> +1 (800) 123-4567</p><p><i className="bi bi-geo-alt me-2" /> 123 Market Street, New York, NY</p><div className="footer-payment"><span>WE ACCEPT</span><i className="bi bi-credit-card-2-front" aria-label="Credit card" /><i className="bi bi-paypal" aria-label="PayPal" /><i className="bi bi-wallet2" aria-label="Digital wallet" /></div></div>
                    </div>
                    <div className="footer-bottom d-flex flex-wrap justify-content-between gap-2"><span>© 2026 s-shop. All rights reserved.</span><span>Made for the little moments. <i className="bi bi-heart-fill" /></span></div>
                </div>
            </div>

        </>
    )
}

export default Footer
