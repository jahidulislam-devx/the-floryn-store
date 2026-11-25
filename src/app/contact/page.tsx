"use client";

import { useState, FormEvent } from "react";
import { MessageCircle, MapPin, Clock, CheckCircle2 } from "lucide-react";

export default function ContactPage() {
    const [name, setName] = useState("");
    const [contactInfo, setContactInfo] = useState("");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !contactInfo.trim() || !message.trim()) return;
        setSubmitted(true);
        setName("");
        setContactInfo("");
        setMessage("");
    };

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div className="max-w-2xl mb-10">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3A5A40]">
                    Get in Touch
                </span>
                <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#1F2937]">
                    Contact The Floryn Store
                </h1>
                <p className="mt-3 text-sm sm:text-base text-[#6B7280]">
                    Have a question about a product, skin type match, or delivery in Cambodia? Send us a message below.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-5 space-y-4">
                    <div className="bg-white rounded-2xl border border-[#ECE7DF] p-5 flex items-start gap-3.5">
                        <MapPin size={20} className="text-[#3A5A40] shrink-0 mt-0.5" />
                        <div>
                            <h2 className="text-sm font-semibold text-[#1F2937]">Location & Delivery</h2>
                            <p className="text-xs text-[#6B7280] mt-1">
                                Phnom Penh, Cambodia • Fast delivery across Phnom Penh & all provinces.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-[#ECE7DF] p-5 flex items-start gap-3.5">
                        <MessageCircle size={20} className="text-[#3A5A40] shrink-0 mt-0.5" />
                        <div>
                            <h2 className="text-sm font-semibold text-[#1F2937]">Telegram & Messenger</h2>
                            <p className="text-xs text-[#6B7280] mt-1">
                                Quick order support and routine advice via Telegram or Facebook Messenger.
                            </p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl border border-[#ECE7DF] p-5 flex items-start gap-3.5">
                        <Clock size={20} className="text-[#3A5A40] shrink-0 mt-0.5" />
                        <div>
                            <h2 className="text-sm font-semibold text-[#1F2937]">Support Hours</h2>
                            <p className="text-xs text-[#6B7280] mt-1">
                                Monday – Sunday: 9:00 AM – 8:00 PM (ICT)
                            </p>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-7 bg-white rounded-2xl border border-[#ECE7DF] p-6 sm:p-8">
                    {submitted ? (
                        <div className="py-8 text-center">
                            <CheckCircle2 size={36} className="text-[#3A5A40] mx-auto" />
                            <h2 className="mt-3 font-serif text-2xl font-semibold text-[#1F2937]">
                                Message Received!
                            </h2>
                            <p className="mt-1 text-sm text-[#6B7280]">
                                Thank you for reaching out to The Floryn Store. We&apos;ll get back to you soon.
                            </p>
                            <button
                                type="button"
                                onClick={() => setSubmitted(false)}
                                className="mt-5 text-xs font-medium text-[#3A5A40] hover:underline"
                            >
                                Send another message
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-medium text-[#374151] mb-1.5">
                                    Your Name *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Enter your name"
                                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] focus:outline-none focus:border-[#3A5A40]"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-[#374151] mb-1.5">
                                    Phone / Telegram / Email *
                                </label>
                                <input
                                    type="text"
                                    required
                                    value={contactInfo}
                                    onChange={(e) => setContactInfo(e.target.value)}
                                    placeholder="+855 ... or @username"
                                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] focus:outline-none focus:border-[#3A5A40]"
                                />
                            </div>

                            <div>
                                <label className="block text-xs font-medium text-[#374151] mb-1.5">
                                    Message *
                                </label>
                                <textarea
                                    rows={4}
                                    required
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Ask about a product, skin concern, or order..."
                                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] focus:outline-none focus:border-[#3A5A40]"
                                />
                            </div>

                            <button
                                type="submit"
                                className="bg-[#3A5A40] text-white px-7 py-3 rounded-full text-sm font-medium hover:bg-[#2C4631] transition-colors"
                            >
                                Send Message
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}