
import { useState } from "react";
const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    return (
        <div className='container'>
            <div className="login-container">
                <div className="login">
                    <div className="login-left" style={{
                                backgroundImage: "url('/assets/images/Login/Frame 2897.png')",
                                backgroundSize: "cover",
                                height:"810px",
                                backgroundPosition: "center",
                                backgroundRepeat: "no-repeat"
                            }}>
                        <div className="login-text">
                            <h1>Simplify <br />
                                management with <br />
                                our <span className="highlight">dashboard.<svg xmlns="http://www.w3.org/2000/svg" className="curve" viewBox="0 0 281 15" fill="none">
                                <path d="M1.3002 12.7846C54.1335 4.11795 183.6 -8.01538 278.8 12.7846" stroke="white" stroke-width="2.6" stroke-linecap="round"/>
                                </svg></span>
                            </h1>
                            <p>Get complete control over operations, performance, and
                            business growth from one powerful panel.</p>
                        </div>
                        {/* <div className="login-image">
                            <div className="man-img">
                                <img src=".\assets\images\Login\man-suit-with-laptop.png" alt="error"/>
                            </div>
                            <div className+"blur">  </div>
                        </div> */}
                    </div>
                    <div className="login-right">
                        <div className="login-right-head">
                            <img className="logo" src=".\assets\images\Login\Logo Side 1.svg" alt="error" />
                            <h2>Login Your Account</h2>
                            <p>Continue managing your sales, purchases, and reports by signing in securely.</p>
                        </div>
                        <div className="login-form">
                            <div className="input-box">
                                <span className="input-icon">
                                    <img src="\assets\images\Login\mail.svg" alt="error" />
                                </span>
                                <input type="email" placeholder="Email Address"/>
                            </div>

                            <div className="input-box">
                                <span className="input-icon">
                                    <img src="\assets\images\Login\lock.svg" alt="error" />
                                </span>
                                <input type={showPassword ? "text" : "password"} placeholder="Password"/>

                                <span className="eye-icon" onClick={() => setShowPassword(!showPassword)}>
                                    {showPassword ?<img src="\assets\images\Login\eyeopen.svg" alt="error" /> : <img src="\assets\images\Login\eyeclose.svg" alt="error" /> }
                                </span>
                            </div>
                            <div className="rules">
                                <p>Password must contain:</p>
                                <ul>
                                    <li>at least 8 characters</li>
                                    <li>a number (0-9)</li>
                                </ul>
                            </div>
                            <button className="login-btn">Login</button>
                        </div>
                        <span>© 2026 Sri animalife Biotech. All rights reserved.</span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login