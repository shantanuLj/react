import React from 'react'

const Header = () => {
    return (
        <>
            <div className="announcement-bar text-center">
                A little something for every day <span className="mx-2">✦</span> Free shipping on orders over $75
            </div>
            <header className="site-header">
                <div className="container">
                    <div className="header-main d-flex align-items-center justify-content-between gap-3">
                        <a className="brand" href="/">s<span>-</span>shop<span className="brand-dot">.</span></a>
                        <nav className="main-nav d-none d-lg-flex align-items-center gap-4" aria-label="Main navigation">
                            <a className="active" href="/">Home</a>
                            <a href="/#shop">Shop</a>
                            <a href="/#categories">Categories</a>
                            <a href="/#why-us">About Us</a>
                            <a href="#contact">Contact Us</a>
                        </nav>
                        <div className="d-flex align-items-center gap-3 gap-md-4">
                            <a className="header-cart" href="#!" aria-label="Shopping cart"><i className="bi bi-bag" /><span>0</span></a>
                            <div className="account">
                                <img src="https://i.pravatar.cc/80?img=47" alt="User avatar" />
                                <div><small>Welcome back,</small><strong>Alex Morgan <i className="bi bi-chevron-down" /></strong></div>
                            </div>
                        </div>
                    </div>
                    <div className="header-bottom d-flex justify-content-between align-items-center gap-3">
                        <nav className="mobile-nav d-flex d-lg-none gap-3" aria-label="Mobile navigation">
                            <a href="/">Home</a><a href="/#shop">Shop</a><a href="/#categories">Categories</a><a href="/#why-us">About Us</a><a href="#contact">Contact Us</a>
                        </nav>
                        <span className="header-note d-none d-lg-block"><i className="bi bi-stars me-2" />Thoughtfully chosen, just for you.</span>
                        <div className="account-menu" aria-label="Account menu">
                            <a href="#!"><i className="bi bi-person" /> My Profile</a>
                            <a href="#!"><i className="bi bi-bag" /> Cart</a>
                            <a href="#!"><i className="bi bi-box-arrow-right" /> Logout</a>
                        </div>
                    </div>
                </div>
            </header>
        </>
    )
}

export default Header