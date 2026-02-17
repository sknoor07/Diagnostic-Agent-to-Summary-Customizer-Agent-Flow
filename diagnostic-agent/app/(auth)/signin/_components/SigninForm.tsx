"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import AuthInput from "./AuthInput";


export default function SigninForm() {
    const router = useRouter();
    const { signin } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

        setError(null);
    };

    const validateForm = () => {
        if (!formData.email.endsWith("@intucate.com")) {
            return "Email must end with @intucate.com";
        }

        if (formData.password.length < 8) {
            return "Password must be at least 8 characters long";
        }

        return null;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const validationError = validateForm();
        if (validationError) {
            setError(validationError);
            return;
        }

        try {
            const user = await signin(formData.email, formData.password);

            if (user?.role === "admin") {
                router.push("/dashboard/admin");
            } else {
                router.push("/dashboard/student");
            }

        } catch (error: any) {
            const message =
                error.response?.data?.message || "Login failed";
            setError(message);
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-zinc-900 p-8 rounded-xl w-full max-w-md space-y-4"
        >
            <h2 className="text-2xl font-bold text-center">Sign In</h2>

            {error && (
                <p className="text-red-500 text-sm text-center">
                    {error}
                </p>
            )}

            <AuthInput
                type="email"
                name="email"
                placeholder="Email (@intucate.com)"
                onChange={handleChange}
            />

            <AuthInput
                type="password"
                name="password"
                placeholder="Password (min 8 characters)"
                onChange={handleChange}
            />

            <button
                type="submit"
                className="w-full bg-indigo-600 p-2 rounded hover:bg-indigo-700"
            >
                Login
            </button>
        </form>
    );
}
