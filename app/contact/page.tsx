"use client";

import { useState } from "react";

export default function Contact() {
    const [form, setForm] = useState<{
        name: string;
        email: string;
        message: string;
    }>({
        name: "",
        email: "",
        message: "",
    });

    const [loading, setLoading] = useState<boolean>(false);
    const [success, setSuccess] = useState<boolean>(false);

    const handleSubmit = async (
        e: React.FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();
        setLoading(true);

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            const data = await res.json();

            if (data.success) {
                setSuccess(true);
                setForm({ name: "", email: "", message: "" });
            }
        } catch (error) {
            console.error(error);
        }

        setLoading(false);
    };

    return (
        <section className="min-h-screen bg-gray-50 flex items-center py-20 px-6">
            <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12">

                {/* Left Side Info */}
                <div>
                    <h1 className="text-5xl font-bold text-[#0B1F3A] leading-tight">
                        Let’s Discuss Your Business
                    </h1>
                    <p className="mt-6 text-lg text-gray-600">
                        Whether you're starting a company, need compliance support,
                        or want legal consultation — our experts are here to help.
                    </p>

                    <div className="mt-10 space-y-6">
                        <div>
                            <p className="font-semibold text-[#0B1F3A]">Email</p>
                            <p className="text-gray-600">support@insidelawservice.com</p>
                        </div>

                        <div>
                            <p className="font-semibold text-[#0B1F3A]">Response Time</p>
                            <p className="text-gray-600">Within 24 hours</p>
                        </div>

                        <div>
                            <p className="font-semibold text-[#0B1F3A]">Consultation</p>
                            <p className="text-gray-600">Free Initial Discussion</p>
                        </div>
                    </div>
                </div>

                {/* Right Side Form Card */}
                <div className="bg-white rounded-3xl shadow-2xl p-10">
                    <h2 className="text-2xl font-semibold text-[#0B1F3A]">
                        Send Us a Message
                    </h2>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-6">

                        <input
                            type="text"
                            placeholder="Your Name"
                            value={form.name}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                setForm({ ...form, name: e.target.value })
                            }
                            required
                            className="w-full border border-gray-300 bg-white p-4 rounded-xl 
               text-black placeholder-gray-500
               focus:outline-none focus:ring-2 focus:ring-[#0B1F3A] 
               focus:border-[#0B1F3A] focus:shadow-md
               transition-all duration-300"
                        />

                        <input
                            type="email"
                            placeholder="Your Email"
                            value={form.email}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                                setForm({ ...form, email: e.target.value })
                            }
                            required
                            className="w-full border border-gray-300 bg-white p-4 rounded-xl 
               text-black placeholder-gray-500
               focus:outline-none focus:ring-2 focus:ring-[#0B1F3A] 
               focus:border-[#0B1F3A] focus:shadow-md
               transition-all duration-300"
                        />

                        <textarea
                            placeholder="Tell us about your requirement..."
                            rows={5}
                            value={form.message}
                            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
                                setForm({ ...form, message: e.target.value })
                            }
                            required
                            className="w-full border border-gray-300 bg-white p-4 rounded-xl 
               text-black placeholder-gray-500
               focus:outline-none focus:ring-2 focus:ring-[#0B1F3A] 
               focus:border-[#0B1F3A] focus:shadow-md
               transition-all duration-300"
                        />

                        <button
                            type="submit"
                            className="w-full bg-[#0B1F3A] text-white py-4 rounded-xl font-medium transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                            {loading ? "Sending..." : "Send Message"}
                        </button>

                        {success && (
                            <p className="text-green-600 text-sm">
                                ✅ Message sent successfully. We’ll contact you shortly.
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
}