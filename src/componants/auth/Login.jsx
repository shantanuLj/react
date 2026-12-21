const Login = (
    <main className="login-page">
        <div className="container">
            <div className="login-card row g-0 overflow-hidden">
                <div className="col-lg-6 login-visual">
                    <div><div className="login-visual-brand">s-shop<span>.</span></div><div className="login-visual-copy"><span>WELCOME TO S-SHOP</span><h1>A little more joy<br />in every day.</h1><p>Your favorite finds are waiting for you.</p></div></div>
                </div>
                <div className="col-lg-6 login-form">
                    <a className="brand" href="/">s<span>-</span>shop<span className="brand-dot">.</span></a>
                    <div className="section-kicker mt-5">GOOD TO SEE YOU AGAIN</div>
                    <h2>Welcome Back<span>.</span></h2>
                    <p>Sign in to discover your next favorite thing.</p>
                    <div className="mt-4"><label className="form-label" htmlFor="login-email">Email ID</label><input className="form-control" id="login-email" type="email" placeholder="Enter your email address" /></div>
                    <div className="mt-3"><label className="form-label" htmlFor="login-password">Password</label><input className="form-control" id="login-password" type="password" placeholder="Enter your password" /></div>
                    <div className="d-flex justify-content-between align-items-center gap-3 mt-3"><div className="form-check"><input className="form-check-input" id="remember-me" type="checkbox" /><label className="form-check-label" htmlFor="remember-me">Remember Me</label></div><a className="login-link" href="#!">Forgot Password?</a></div>
                    <button type="button" className="btn btn-primary w-100 login-button">Login <i className="bi bi-arrow-right ms-2" /></button>
                    <div className="signup-copy">New to s-shop? <a className="login-link" href="#!">Sign Up</a></div>
                </div>
            </div>
        </div>
    </main>
)

export default Login
