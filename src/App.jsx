import { useState } from "react";

import {
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    KeyRound,
    AlertCircle
} from "lucide-react";

import Signup from "./Signup.jsx";
import LozyIcon from "./LozyIcon.jsx";


export default function App() {

    const [showPassword, setShowPassword] = useState(false);
    const [showSignup, setShowSignup] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [errors, setErrors] = useState({});
    const [formMessage, setFormMessage] = useState("");


    // Handle Sign In

    function handleSignIn(event) {

        event.preventDefault();

        const newErrors = {};

        if (!email.trim()) {
            newErrors.email = "Please enter your email address.";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
        ) {
            newErrors.email = "Please enter a valid email address.";
        }

        if (!password.trim()) {
            newErrors.password = "Please enter your password.";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            setFormMessage("Please complete the highlighted fields.");
            return;
        }

        setFormMessage("");

        alert("Sign in interface working!");

    }


    // Clear individual field errors

    function handleEmailChange(value) {
        setEmail(value);

        setErrors((previous) => ({
            ...previous,
            email: ""
        }));

        setFormMessage("");
    }


    function handlePasswordChange(value) {
        setPassword(value);

        setErrors((previous) => ({
            ...previous,
            password: ""
        }));

        setFormMessage("");
    }


    if (showSignup) {
        return (
            <Signup
                onSignIn={() => setShowSignup(false)}
            />
        );
    }


    return (

        <div className="min-h-screen min-h-[100svh] w-full
            bg-green-300 flex items-center justify-center
            px-3 py-6 sm:px-6 sm:py-8">

            {/* Main Login Card */}

            <main className="w-full max-w-lg
                bg-white
                rounded-4xl
                shadow-xl
                px-5 py-8
                sm:px-9 sm:py-10
                lg:px-10 lg:py-10">

                {/* Logo */}

                <div className="flex justify-center
                    mt-1 mb-6 sm:mb-7">

                    <div className="w-14 h-14 sm:w-16 sm:h-16
                        bg-slate-950 rounded-2xl
                        flex items-center justify-center
                        shadow-md">

                        <LozyIcon
                            size={42}
                            background="#080808"
                        />

                    </div>
                </div>


                {/* Heading */}

                <h1 className="text-4xl sm:text-5xl
                    font-extrabold tracking-tight
                    text-slate-800 text-center">

                    <span className="text-5xl sm:text-6xl
                        font-extrabold
                        bg-gradient-to-t from-blue-500
                        via-green-500 to-yellow-400
                        bg-clip-text text-transparent">

                        W

                    </span>

                    elcome

                    <span className="text-5xl sm:text-6xl
                        font-extrabold inline-block
                        rotate-7 mx-2
                        bg-gradient-to-r from-blue-500
                        via-red-500 to-yellow-400
                        bg-clip-text text-transparent">

                        B

                    </span>

                    ack

                </h1>


                {/* Description */}

                <p className="text-slate-500 text-center
                    mt-3 text-sm sm:text-base">

                    Please enter your details to sign in
                    to your account.

                </p>


                {/* Login Form */}

                <form
                    className="mt-8 sm:mt-9"
                    onSubmit={handleSignIn}
                    noValidate
                >

                    {/* Email */}

                    <div className="mb-6">

                        <label className="block text-sm sm:text-base
                            font-semibold text-slate-700 mb-2">

                            Email

                        </label>

                        <div className="relative">

                            <Mail
                                size={21}
                                className="absolute left-4 top-1/2
                                -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="email"
                                placeholder="name@company.com"
                                value={email}
                                onChange={(event) =>
                                    handleEmailChange(event.target.value)
                                }
                                aria-invalid={Boolean(errors.email)}
                                className={`w-full border
                                rounded-xl
                                pl-12 pr-4 py-4
                                text-base
                                outline-none
                                transition duration-200
                                ${
                                    errors.email
                                        ? "border-red-400 focus:ring-2 focus:ring-red-100"
                                        : "border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                }`}
                            />

                        </div>

                        {errors.email && (

                            <p className="text-red-500 text-xs
                                mt-2 font-medium">

                                {errors.email}

                            </p>

                        )}

                    </div>


                    {/* Password */}

                    <div className="mb-7">

                        <div className="flex justify-between
                            items-center gap-2 mb-2">

                            <label className="text-sm sm:text-base
                                font-semibold text-slate-700">

                                Password

                            </label>

                            <a
                                href="#"
                                onClick={(event) => event.preventDefault()}
                                className="text-xs sm:text-sm
                                font-semibold text-blue-500
                                hover:text-blue-800
                                flex items-center gap-1
                                whitespace-nowrap"
                            >

                                <KeyRound size={15} />

                                Forgot password?

                            </a>

                        </div>


                        <div className="relative">

                            <LockKeyhole
                                size={21}
                                className="absolute left-4 top-1/2
                                -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={(event) =>
                                    handlePasswordChange(event.target.value)
                                }
                                aria-invalid={Boolean(errors.password)}
                                className={`w-full border
                                rounded-xl
                                pl-12 pr-12 py-4
                                text-base
                                outline-none
                                transition duration-200
                                ${
                                    errors.password
                                        ? "border-red-400 focus:ring-2 focus:ring-red-100"
                                        : "border-slate-200 focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                }`}
                            />


                            {/* Show / Hide Password */}

                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword(!showPassword)
                                }
                                aria-label={
                                    showPassword
                                        ? "Hide password"
                                        : "Show password"
                                }
                                className="absolute right-4 top-1/2
                                -translate-y-1/2
                                text-slate-400
                                hover:text-slate-700
                                transition"
                            >

                                {showPassword
                                    ? <EyeOff size={21} />
                                    : <Eye size={21} />
                                }

                            </button>

                        </div>


                        {errors.password && (

                            <p className="text-red-500 text-xs
                                mt-2 font-medium">

                                {errors.password}

                            </p>

                        )}

                    </div>


                    {/* Sign In Button */}

                    <button
                        type="submit"
                        className="w-full
                        bg-blue-500
                        text-white font-semibold
                        py-4
                        text-base
                        rounded-xl
                        cursor-pointer
                        hover:bg-blue-600
                        active:scale-[0.99]
                        transition duration-200
                        shadow-sm"
                    >

                        Sign in

                    </button>

                </form>


                {/* Sign Up */}

                <p className="text-center
                    text-sm sm:text-base
                    my-6 text-slate-500">

                    Don't have an account?{" "}

                    <a
                        href="#"
                        onClick={(event) => {
                            event.preventDefault();
                            setShowSignup(true);
                        }}
                        className="text-blue-500
                        font-semibold
                        hover:text-blue-700
                        cursor-pointer"
                    >

                        Sign Up

                    </a>

                </p>


                {/* Divider */}

                <div className="w-full h-px
                    bg-slate-300">
                </div>


                {/* Social Login */}

                <div className="mt-7 sm:mt-8">

                    <p className="text-center
                        text-sm sm:text-base
                        font-medium text-slate-700
                        mb-5">

                        Or continue with

                    </p>


                    <div className="flex items-center
                        justify-center gap-4 sm:gap-6">


                        {/* Google */}

                        <button
                            type="button"
                            aria-label="Continue with Google"
                            className="w-12 h-12 shrink-0
                            flex items-center justify-center
                            rounded-full cursor-pointer
                            hover:bg-slate-200
                            transition"
                        >

                            <svg
                                className="w-7 h-7"
                                viewBox="0 0 48 48"
                            >

                                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/>

                                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.71 7.17l7.3 5.67c4.26-3.93 7.45-9.72 7.45-17.31Z"/>

                                <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.75-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.54 2.56 10.78l7.97-6.19Z"/>

                                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.3-5.67c-2.02 1.35-4.61 2.15-8.6 2.15-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 43.62 14.62 48 24 48Z"/>

                            </svg>

                        </button>


                        {/* GitHub */}

                        <button
                            type="button"
                            aria-label="Continue with GitHub"
                            className="w-12 h-12 shrink-0
                            flex items-center justify-center
                            rounded-full cursor-pointer
                            hover:bg-slate-200
                            transition"
                        >

                            <svg
                                className="w-7 h-7 text-slate-900"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >

                                <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22c0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.3c0 .32.22.69.83.58A12 12 0 0 0 12 .5Z"/>

                            </svg>

                        </button>


                        {/* Lozy AI */}

                        <button
                            type="button"
                            aria-label="Continue with Lozy AI"
                            className="w-12 h-12 shrink-0
                            flex items-center justify-center
                            rounded-full cursor-pointer
                            hover:bg-cyan-100
                            transition"
                        >

                            <LozyIcon
                                size={30}
                                background="#080808"
                            />

                        </button>


                        {/* Apple */}

                        <button
                            type="button"
                            aria-label="Continue with Apple"
                            className="w-12 h-12 shrink-0
                            flex items-center justify-center
                            rounded-full cursor-pointer
                            hover:bg-slate-200
                            transition"
                        >

                            <svg
                                className="w-7 h-7 text-slate-900"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                            >

                                <path d="M16.37 12.05c.02 2.1 1.84 2.8 1.86 2.81-.02.05-.29 1-.96 1.99-.58.85-1.18 1.7-2.13 1.72-.93.02-1.23-.56-2.3-.56-1.08 0-1.42.54-2.3.58-.92.04-1.62-.92-2.2-1.77-1.2-1.73-2.12-4.88-.88-7.01.62-1.06 1.73-1.73 2.94-1.75.92-.02 1.79.62 2.3.62.5 0 1.53-.77 2.58-.66.44.02 1.68.18 2.48 1.35-.06.04-1.48.87-1.47 2.68ZM14.67 6.5c.48-.58.8-1.39.71-2.2-.69.03-1.53.46-2.03 1.04-.45.52-.84 1.35-.73 2.14.77.06 1.56-.39 2.05-.98Z"/>

                            </svg>

                        </button>

                    </div>

                </div>

            </main>


            {/* Error Toast */}

            {formMessage && (

                <div className="fixed bottom-5 left-1/2
                    -translate-x-1/2
                    w-[calc(100%-2rem)] max-w-md
                    bg-red-50 border border-red-200
                    text-red-600
                    px-4 py-3
                    rounded-full shadow-lg
                    flex items-center gap-3
                    z-50">

                    <AlertCircle size={20} className="shrink-0" />

                    <p className="text-sm font-medium">

                        {formMessage}

                    </p>

                </div>

            )}

        </div>
    );
}