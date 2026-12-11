import { useState } from "react";
import {
    UserRound,
    Mail, 
    LockKeyhole, 
    Eye, 
    EyeOff,

} from "lucide-react"

import LozyIcon from "./LozyIcon.jsx";

export default function Signup({ onSignIn }) {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);


    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [agree, setAgree] = useState(false);

    // password strength checks

    const hasLength = password.length >= 8;
    const hasNumber = /[0-9]/.test(password);
    const hasUppercase = /[A-Z]/.test(password);
    const hasSymbol = /[^A-Za-z0-9]/.test(password);

    const strength = [hasLength, hasNumber, hasUppercase, hasSymbol]
    .filter(Boolean).length;
    const handleSignup = (event) => {
        event.preventDefault();
        if (!agree) {alert("Please accept the terms and conditions.");
            return;
        }
        if (password !== confirmPassword) {alert("Your passwords do not match.");
            return;
        }
        if (strength <3) {alert("Please create a stronger password.");
            return;
        }
        alert("Signup interface working! Real account creation comes later.");
    };

    return (
        <main 
         className="bg-slate-300 min-h-screen 
         flex items-center justify-center 
         px-3 py-6 sm:p-4">
            <div className="w-full max-w-lg bg-white 
                sm:p-7 p-5 md:p-8 rounded-4xl  
                shadow-lg">
                {/* Heading */} 

                <div className="text-center mb-6 sm:mb-7">
                    <h1 className="sm:text-4xl text-sm font-extrabold text-slate-800">
                        <span
                        className="text-5xl font-extrabold bg-gradient-to-r from-blue-500
                        via-green-500 to-yellow-400 bg-clip-text text-transparent"
                        >
                        Create 
                        </span>
                        <span
                        className="text-5xl font-extrabold bg-gradient-to-t from-blue-500
                        via-red-500 to-yellow-400 bg-clip-text text-transparent mx-3"
                        >
                        Account
                        </span>
                    
                    </h1>
                    <p className="text-sm sm:text-base text-slate-500 mt-2">Welcome to My projects</p>
                </div>
                {/* Signup form */}
                <form onSubmit={handleSignup}>
                    {/* full Name */}
                    <div className="mb-5">
                        <label className="block text-sm font-semibold text-slate-700
                            mb-2">
                            Full Name
                        </label>
                        <div className="relative">
                            <UserRound className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            size={20} />
                            <input
                                type="text"
                                placeholder="Enter Your full name"
                                required
                                className="w-full border border-slate-200 rounded-xl px-12 py-4 outline-none focus:border-blue-500
                                focus:ring-2 focus:ring-blue-100"/>
                        </div>
                    </div>
                    {/* Email */}
                    <div className="mb-5">
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Email Address
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 " 
                            size={20}/>
                            <input
                                type="email"
                                placeholder="name@company.com"
                                required
                                className="w-full border border-slate-200 
                                outline-none focus:border-blue-500 rounded-xl px-12
                                py-4 focus:ring-blue-100 focus:ring-2"
                            />
                        </div>
                    </div>

                    {/* password */}
                    <div className="mb-5">
                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Password
                        </label>
                        <div className="relative">
                            <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2
                            text-slate-400" size={20}/>
                            <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="Create your password"
                            required
                            className="w-full border border-slate-200 focus:ring-blue-100
                            focus:border-blue-500 outline-none focus:ring-2 py-4 pr-4 pl-12
                            rounded-xl"/>

                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700">
                                    {
                                    showPassword ? 
                                    <EyeOff size={20} /> 
                                    : 
                                    <Eye size={20}/>
                                    }

                            </button>

                        </div>
                        {/* Password strength */}
                        <div className="mt-3">
                                <div className="flex justify-between text-xs mb-2 ">
                                    <span className="text-slate-500 ">
                                        Password strength
                                    </span>
                                    <span className={`font-bold ${
                                        password.length === 0 ? "text-slate-500" :
                                        strength <= 1 ? "text-red-500" :
                                        strength <= 2 ? "text-yellow-500" :
                                        strength <= 3 ? "text-blue-500" :
                                        "text-green-500"
                                        }`}>
                                        {password.length === 0 ? 
                                            "Not entered" :
                                            strength <= 1 ? "Weak"
                                            : strength <= 2 ? "Fair" :
                                            strength <= 3 ? "Good" : 
                                            "strong"
                                        }
                                    </span>
                                    <div className="flex gap-1">
                                        {[1, 2, 3, 4].map((level) => (
                                            <div
                                                key={level}
                                                className={`h-1.5 flex-1 rounded-full ${
                                                    strength >= level ? 
                                                    strength <= 1 ? "bg-red-500" :
                                                    strength <= 2 ? "bg-yellow-500" :
                                                    strength <= 3 ? "bg-blue-500" :
                                                    "bg-green-500 " : "bg-slate-200"
                                                }`}
                                            />
                                        ))}
                                        
                                    </div>
                                </div>

                        </div>

                        {/* confirm password */}

                        <div className="mb-5">
                            <label
                                className="block text-sm font-semibold text-slate-700 mb-2">
                                Confirm Password
                            </label>
                            <div className="relative">
                                <LockKeyhole className="absolute 
                                    left-4 top-1/2 -translate-y-1/2 text-slate-500"
                                    size={20}/>
                                    <input
                                    type={showConfirmPassword ? "text"
                                        : "password"
                                    }
                                    value={confirmPassword}
                                    onChange={(event) =>
                                        setConfirmPassword(event.target.value)
                                    }
                                    placeholder="Confirm your password"
                                    required
                                    className="w-full border border-slate-200 rounded-xl 
                                    outline-none focus:ring-blue-100
                                    focus:border-blue-500 py-4 px-12 
                                    focus:ring-2 "/>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowConfirmPassword( !showConfirmPassword)
                                        }
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400">
                                        {showConfirmPassword ? 
                                            <EyeOff size={20}/>
                                            :
                                            <Eye size={20}/>
                                        }
                                    </button>
                                    
                            </div>

                            {confirmPassword.length > 0 && (
                                <p
                                    className={`text-xs mt-2 ${
                                    password === confirmPassword ?
                                    "text-green-600" : "text-red-500"
                                    }`}>
                                    {password === confirmPassword ? "Passwords match"
                                    :
                                    "Passwords do not match"}
                                </p>
                                    )}

                            {/* Terms */}

                            <div className="flex items-start gap-2 my-6
                            text-sm text-slate-600 ">
                                <input
                                type="checkbox"
                                checked={agree}
                                onChange={(event) =>
                                    setAgree(event.target.checked)
                                }
                                className="accent-blue-600"/>I agree to the Terms of Service and Privacy policy.
                            
                            </div>

                            {/* Create Account */}
                            <button
                                type="submit"
                                className="w-full bg-blue-500 
                                text-white font-bold py-4 rounded-xl 
                                hover:bg-blue-600 transition duration-200
                                shadow-md">
                                    Create Account
                                </button>
                            
                        </div>

                    </div>
                </form> 
                

                {/* Divider */}
                <div className="w-full h-px bg-slate-600 my-7"></div>
                
                {/* Social Login */}
                <div className="mt-7">
                    <p className="text-center text-sm font-medium text-slate-700 mb-4">
                        Or sign up with
                    </p>
                    <div className="w-full flex items-center justify-center gap-3 font-bold">
                        {/* Google */}
                        <button type="button"
                            aria-label="Continue with Google"
                            className="w-14 h-12 shrink-0 
                            flex items-center justify-center 
                            rounded-xl cursor-pointer py-3 px-6
                            text-sm text-slate-400
                            hover:bg-slate-400/30 transition">

                            <svg className="w-6 h-6" viewBox="0 0 48 48">
                                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/>
                                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.71 7.17l7.3 5.67c4.26-3.93 7.45-9.72 7.45-17.31Z"/>
                                <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.75-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.54 2.56 10.78l7.97-6.19Z"/>
                                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.3-5.67c-2.02 1.35-4.61 2.15-8.6 2.15-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 43.62 14.62 48 24 48Z"/>
                            </svg>
                        </button>
                        {/* GitHub */} 
                        <button type="button"
                            aria-label="Continue with GitHub"
                            className="w-14 h-12 shrink-0 
                            flex items-center justify-center 
                            cursor-pointer mx-6
                            rounded-full text-sm text-slate-400
                            hover:bg-slate-400/30 transition">

                            <svg class="w-6 h-6 text-slate-900" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.3c0 .32.22.69.83.58A12 12 0 0 0 12 .5Z"/>
                            </svg>
                        </button>
                        
                        {/* Lozy */ }
                        <button type="button"
                            aria-label="Continue with Lozy AI"
                            className="w-14 h-12 shrink-0 
                            flex items-center justify-center 
                            rounded-full text-sm text-slate-400
                            cursor-pointer hover:bg-cyan-400/30 transition">
            
                            
                                <LozyIcon size={25} background="#080808" />
                        
            
                        </button>

                        {/* Apple */}
                        <button type="button"
                            aria-label="Continue with Apple"
                            className="w-14 h-12 shrink-0 
                            flex items-center justify-center 
                            cursor-pointer text-sm text-slate-400
                            rounded-full hover:bg-slate-400/30 transition">

                            <svg className="w-6 h-6 text-slate-900" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M16.37 12.05c.02 2.1 1.84 2.8 1.86 2.81-.02.05-.29 1-.96 1.99-.58.85-1.18 1.7-2.13 1.72-.93.02-1.23-.56-2.3-.56-1.08 0-1.42.54-2.3.58-.92.04-1.62-.92-2.2-1.77-1.2-1.73-2.12-4.88-.88-7.01.62-1.06 1.73-1.73 2.94-1.75.92-.02 1.79.62 2.3.62.5 0 1.53-.77 2.58-.66.44.02 1.68.18 2.48 1.35-.06.04-1.48.87-1.47 2.68ZM14.67 6.5c.48-.58.8-1.39.71-2.2-.69.03-1.53.46-2.03 1.04-.45.52-.84 1.35-.73 2.14.77.06 1.56-.39 2.05-.98Z"/>
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Sign in */}
            <p
                className="text-center text-sm mt-6 text-slate-500">
                Already have an account?
                <a
                    href="#"
                    onClick={onSignIn}
                    className="text-blue-500 font-bold hover:text-blue-700 cursor-pointer">
                        Sign In
                </a>
            </p>

            </div>

            

        </main>
    );
}