"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import SignupInput from "./SignupInput";

export default function SignupForm() {
    const router = useRouter();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "admin",
    });

    const [error, setError] = useState("");

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

        setError("");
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
            await api.post("/auth/signup", formData);
            router.push("/signin");
        } catch (err: any) {
            setError(err.response?.data?.message || "Something went wrong");
        }
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-zinc-900 p-8 rounded-xl w-full max-w-md space-y-4"
        >
            <h2 className="text-2xl font-bold text-center">Sign Up</h2>

            {error && (
                <p className="text-red-500 text-sm text-center">{error}</p>
            )}

            <SignupInput
                type="text"
                name="name"
                placeholder="Full Name"
                onChange={handleChange}
            />

            <SignupInput
                type="email"
                name="email"
                placeholder="Email (@intucate.com)"
                onChange={handleChange}
            />

            <SignupInput
                type="password"
                name="password"
                placeholder="Password (min 8 characters)"
                onChange={handleChange}
            />

            <button
                type="submit"
                className="w-full bg-indigo-600 p-2 rounded hover:bg-indigo-700"
            >
                Create Account
            </button>
        </form>
    );
}
