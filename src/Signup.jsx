
import { useState } from "react";
import {
    UserRound,
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    AlertCircle,
} from "lucide-react";

import LozyIcon from "./LozyIcon.jsx";

export default function Signup({ onSignIn }) {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [agree, setAgree] = useState(false);

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [errors, setErrors] = useState({});
    const [formMessage, setFormMessage] = useState("");

    // Password strength checks

    const hasLength = password.length >= 8;
    const hasNumber = /[0-9]/.test(password);
    const hasUppercase = /[A-Z]/.test(password);
    const hasSymbol = /[^A-Za-z0-9]/.test(password);

    const strength = [
        hasLength,
        hasNumber,
        hasUppercase,
        hasSymbol,
    ].filter(Boolean).length;

    // Password strength text

    const strengthText =
        password.length === 0
            ? "Not entered"
            : strength <= 1
            ? "Weak"
            : strength === 2
            ? "Fair"
            : strength === 3
            ? "Good"
            : "Strong";

    const strengthTextColor =
        password.length === 0
            ? "text-slate-500"
            : strength <= 1
            ? "text-red-500"
            : strength === 2
            ? "text-yellow-500"
            : strength === 3
            ? "text-blue-500"
            : "text-green-500";

    // Signup validation

    const handleSignup = (event) => {
        event.preventDefault();

        const newErrors = {};

        if (!fullName.trim()) {
            newErrors.fullName = "Please enter your full name.";
        }

        if (!email.trim()) {
            newErrors.email = "Please enter your email address.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            newErrors.email = "Please enter a valid email address.";
        }

        if (!password) {
            newErrors.password = "Please create a password.";
        } else if (strength < 3) {
            newErrors.password = "Your password is too weak.";
        }

        if (!confirmPassword) {
            newErrors.confirmPassword = "Please confirm your password.";
        } else if (password !== confirmPassword) {
            newErrors.confirmPassword = "Your passwords do not match.";
        }

        if (!agree) {
            newErrors.agree = "Please accept the terms and conditions.";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length > 0) {
            setFormMessage("Please complete the highlighted fields.");
            return;
        }

        setFormMessage("");

        alert("Signup interface working!");
    };

    return (
        <main className="min-h-dvh w-full bg-slate-300 flex items-center justify-center px-3 py-5 sm:px-5 sm:py-7">

            <div className="w-full max-w-lg bg-white rounded-3xl sm:rounded-4xl shadow-xl px-5 py-6 sm:px-8 sm:py-7">

                {/* Logo */}

                <div className="flex justify-center mt-1 mb-5 sm:mb-6">

                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-slate-950 rounded-2xl flex items-center justify-center shadow-md">

                        <LozyIcon size={44} background="#080808" />

                    </div>

                </div>

                {/* Heading */}

                <div className="text-center mb-6">

                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">

                        <span className="text-4xl sm:text-5xl bg-gradient-to-r from-blue-500 via-green-500 to-yellow-400 bg-clip-text text-transparent">
                            Create
                        </span>

                        {" "}

                        <span className="text-4xl sm:text-5xl bg-gradient-to-t from-blue-500 via-red-500 to-yellow-400 bg-clip-text text-transparent">
                            Account
                        </span>

                    </h1>

                    <p className="text-sm sm:text-base text-slate-500 mt-3">
                        Welcome to My projects
                    </p>

                </div>

                {/* Signup Form */}

                <form onSubmit={handleSignup} noValidate>

                    {/* Full Name */}

                    <div className="mb-4 sm:mb-5">

                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Full Name
                        </label>

                        <div className="relative">

                            <UserRound
                                size={20}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="text"
                                value={fullName}
                                onChange={(event) => {
                                    setFullName(event.target.value);
                                    setErrors((prev) => ({
                                        ...prev,
                                        fullName: "",
                                    }));
                                }}
                                placeholder="Enter your full name"
                                className={`w-full h-12 sm:h-13 border rounded-xl pl-12 pr-4 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-100 transition ${
                                    errors.fullName
                                        ? "border-red-500"
                                        : "border-slate-200 focus:border-blue-500"
                                }`}
                            />

                        </div>

                        {errors.fullName && (
                            <p className="text-red-500 text-xs mt-2">
                                {errors.fullName}
                            </p>
                        )}

                    </div>

                    {/* Email */}

                    <div className="mb-4 sm:mb-5">

                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Email Address
                        </label>

                        <div className="relative">

                            <Mail
                                size={20}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type="email"
                                value={email}
                                onChange={(event) => {
                                    setEmail(event.target.value);
                                    setErrors((prev) => ({
                                        ...prev,
                                        email: "",
                                    }));
                                }}
                                placeholder="name@company.com"
                                className={`w-full h-12 sm:h-13 border rounded-xl pl-12 pr-4 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-100 transition ${
                                    errors.email
                                        ? "border-red-500"
                                        : "border-slate-200 focus:border-blue-500"
                                }`}
                            />

                        </div>

                        {errors.email && (
                            <p className="text-red-500 text-xs mt-2">
                                {errors.email}
                            </p>
                        )}

                    </div>

                    {/* Password */}

                    <div className="mb-4 sm:mb-5">

                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Password
                        </label>

                        <div className="relative">

                            <LockKeyhole
                                size={20}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(event) => {
                                    setPassword(event.target.value);
                                    setErrors((prev) => ({
                                        ...prev,
                                        password: "",
                                    }));
                                }}
                                placeholder="Create your password"
                                className={`w-full h-12 sm:h-13 border rounded-xl pl-12 pr-12 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-100 transition ${
                                    errors.password
                                        ? "border-red-500"
                                        : "border-slate-200 focus:border-blue-500"
                                }`}
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                            >
                                {showPassword ? (
                                    <EyeOff size={20} />
                                ) : (
                                    <Eye size={20} />
                                )}
                            </button>

                        </div>

                        {errors.password && (
                            <p className="text-red-500 text-xs mt-2">
                                {errors.password}
                            </p>
                        )}

                        {/* Password Strength */}

                        <div className="mt-3">

                            <div className="flex items-center justify-between text-xs mb-2">

                                <span className="text-slate-500">
                                    Password strength
                                </span>

                                <span className={`font-bold ${strengthTextColor}`}>
                                    {strengthText}
                                </span>

                            </div>

                        </div>

                    </div>

                    {/* Confirm Password */}

                    <div className="mb-4 sm:mb-5">

                        <label className="block text-sm font-semibold text-slate-700 mb-2">
                            Confirm Password
                        </label>

                        <div className="relative">

                            <LockKeyhole
                                size={20}
                                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                            />

                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                value={confirmPassword}
                                onChange={(event) => {
                                    setConfirmPassword(event.target.value);
                                    setErrors((prev) => ({
                                        ...prev,
                                        confirmPassword: "",
                                    }));
                                }}
                                placeholder="Confirm your password"
                                className={`w-full h-12 sm:h-13 border rounded-xl pl-12 pr-12 text-sm sm:text-base outline-none focus:ring-2 focus:ring-blue-100 transition ${
                                    errors.confirmPassword
                                        ? "border-red-500"
                                        : "border-slate-200 focus:border-blue-500"
                                }`}
                            />

                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                            >
                                {showConfirmPassword ? (
                                    <EyeOff size={20} />
                                ) : (
                                    <Eye size={20} />
                                )}
                            </button>

                        </div>

                        {errors.confirmPassword && (
                            <p className="text-red-500 text-xs mt-2">
                                {errors.confirmPassword}
                            </p>
                        )}

                        {/* Password Match Feedback */}

                        {confirmPassword.length > 0 && (

                            <p className={`text-xs mt-2 ${
                                password === confirmPassword
                                    ? "text-green-600"
                                    : "text-red-500"
                            }`}>

                                {password === confirmPassword
                                    ? "Passwords match"
                                    : "Passwords do not match"
                                }

                            </p>

                        )}

                    </div>

                    {/* Terms and Conditions */}

                    <div className="flex items-start gap-2 my-4 sm:my-5 text-xs sm:text-sm text-slate-600">

                        <input
                            type="checkbox"
                            checked={agree}
                            onChange={(event) => {
                                setAgree(event.target.checked);
                                setErrors((prev) => ({
                                    ...prev,
                                    agree: "",
                                }));
                            }}
                            className="accent-blue-600 mt-0.5 shrink-0"
                        />

                        <span>
                            I agree to the Terms of Service and Privacy Policy.
                        </span>

                    </div>

                    {errors.agree && (
                        <p className="text-red-500 text-xs -mt-3 mb-4">
                            {errors.agree}
                        </p>
                    )}

                    {/* Create Account Button */}

                    <button
                        type="submit"
                        className="w-full h-12 sm:h-13 bg-blue-500 text-white font-bold rounded-xl hover:bg-blue-600 active:scale-[0.99] transition duration-200 shadow-md cursor-pointer"
                    >
                        Create Account
                    </button>

                </form>

                {/* Divider */}

                <div className="w-full h-px bg-slate-300 my-5 sm:my-6"></div>

                {/* Social Login */}

                <div className="mt-5">

                    <p className="text-center text-sm font-medium text-slate-700 mb-3">
                        Or sign up with
                    </p>

                    <div className="flex items-center justify-center gap-4 sm:gap-6">

                        {/* Google */}

                        <button type="button" aria-label="Continue with Google" className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center rounded-full hover:bg-slate-200 transition">

                            <svg className="w-6 h-6" viewBox="0 0 48 48">
                                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/>
                                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.71 7.17l7.3 5.67c4.26-3.93 7.45-9.72 7.45-17.31Z"/>
                                <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.75-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.54 2.56 10.78l7.97-6.19Z"/>
                                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.8l-7.3-5.67c-2.02 1.35-4.61 2.15-8.6 2.15-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 43.62 14.62 48 24 48Z"/>
                            </svg>

                        </button>

                        {/* GitHub */}

                        <button type="button" aria-label="Continue with GitHub" className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center rounded-full hover:bg-slate-200 transition">

                            <svg className="w-6 h-6 text-slate-900" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.17 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.25 2.87.12 3.17.77.84 1.24 1.91 1.24 3.22c0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.3c0 .32.22.69.83.58A12 12 0 0 0 12 .5Z"/>
                            </svg>

                        </button>

                        {/* Lozy AI */}

                        <button type="button" aria-label="Continue with Lozy AI" className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center rounded-full hover:bg-cyan-100 transition">

                            <LozyIcon size={29} background="#080808" />

                        </button>

                        {/* Apple */}

                        <button type="button" aria-label="Continue with Apple" className="w-11 h-11 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center rounded-full hover:bg-slate-200 transition">

                            <svg className="w-6 h-6 text-slate-900" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M16.37 12.05c.02 2.1 1.84 2.8 1.86 2.81-.02.05-.29 1-.96 1.99-.58.85-1.18 1.7-2.13 1.72-.93.02-1.23-.56-2.3-.56-1.08 0-1.42.54-2.3.58-.92.04-1.62-.92-2.2-1.77-1.2-1.73-2.12-4.88-.88-7.01.62-1.06 1.73-1.73 2.94-1.75.92-.02 1.79.62 2.3.62.5 0 1.53-.77 2.58-.66.44.02 1.68.18 2.48 1.35-.06.04-1.48.87-1.47 2.68ZM14.67 6.5c.48-.58.8-1.39.71-2.2-.69.03-1.53.46-2.03 1.04-.45.52-.84 1.35-.73 2.14.77.06 1.56-.39 2.05-.98Z"/>
                            </svg>

                        </button>

                    </div>

                </div>

                {/* Sign In */}

                <p className="text-center text-xs sm:text-sm mt-5 text-slate-500">

                    Already have an account?{" "}

                    <a
                        href="#"
                        onClick={(event) => {
                            event.preventDefault();
                            onSignIn?.();
                        }}
                        className="text-blue-500 font-bold hover:text-blue-700 cursor-pointer"
                    >
                        Sign In
                    </a>

                </p>

            </div>

            {/* Bottom Notification */}

            {formMessage && (
                <div
                    role="alert"
                    className="
                    fixed bottom-5 left-1/2 -translate-x-1/2 w-[90%] 
                    max-w-sm bg-slate-900 text-white px-5 py-3 
                    rounded-full shadow-xl 
                    flex items-center gap-3 z-50"
                >
                    <span className="text-red-400">
                        <AlertCircle size={20} />
                    </span>

                    <p className="text-sm font-medium">
                        {formMessage}
                    </p>
                </div>
            )}

        </main>
    );
}
