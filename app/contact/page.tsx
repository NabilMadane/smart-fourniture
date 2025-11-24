import React from 'react';
const locations = [
    {
        title: "Head Office",
        address: "New York, USA",
        phone: "+1 555-123-456",
        email: "office@smartfournitures.com",
        map: "https://www.google.com/maps?q=40.712776,-74.005974&output=embed",
    },
    {
        title: "Workshop & Production",
        address: "Los Angeles, USA",
        phone: "+1 555-987-654",
        email: "workshop@smartfournitures.com",
        map: "https://www.google.com/maps?q=34.052235,-118.243683&output=embed",
    },
    {
        title: "Retail Store",
        address: "London, UK",
        phone: "+44 20 1234 5678",
        email: "store@smartfournitures.com",
        map: "https://www.google.com/maps?q=51.507351,-0.127758&output=embed",
    },
];
const Page = () => {
    return (
        <>
            <div className="mx-auto max-w-4xl text-center mb-16 pt-16 px-4 sm:px-6 lg:px-0">
                <p className="text-4xl font-black leading-tight tracking-[-0.033em] text-text-light sm:text-5xl">
                    Contact Us
                </p>
                <p className="mt-4 text-lg text-subtle-text-light">
                    We'd love to hear from you! Whether you have a question about our products, an order, or just want
                    to share your latest sewing project, feel free to reach out.
                </p>
            </div>

            <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-3 gap-8">
                    {locations.map((loc, index) => (
                        <div key={index} className="rounded-xl border bg-white border-gray-300 p-4 shadow-sm">
                            <h2 className="text-xl font-semibold mb-2">{loc.title}</h2>
                            <p className="text-sm">{loc.address}</p>
                            <p className="text-sm">📞 {loc.phone}</p>
                            <p className="text-sm">✉️ {loc.email}</p>

                            <div className="mt-4 rounded-xl overflow-hidden h-48">
                                <iframe
                                    src={loc.map}
                                    className="w-full h-full"
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                ></iframe>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="flex flex-col gap-12 mb-16 px-4 sm:px-6 lg:px-8">
                <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-8 shadow-sm">
                    <h3 className="text-xl font-bold text-black mb-6">Send us a Message</h3>
                    <form className="grid grid-cols-1 gap-6">

                        {/* NAME */}
                        <div>
                            <label
                                className="block text-sm font-medium text-gray-700 mb-1"
                                htmlFor="name"
                            >
                                Your Name
                            </label>

                            <input
                                id="name"
                                name="name"
                                type="text"
                                required
                                className="
        block w-full rounded-lg
        border border-gray-300
        bg-white text-black
        px-4 py-2
        shadow-sm
        focus:ring-2 focus:ring-primary
        focus:outline-none
        sm:text-sm
      "
                            />
                        </div>

                        {/* EMAIL */}
                        <div>
                            <label
                                className="block text-sm font-medium text-gray-700 mb-1"
                                htmlFor="email"
                            >
                                Your Email
                            </label>

                            <input
                                id="email"
                                name="email"
                                type="email"
                                required
                                className="
        block w-full rounded-lg
        border border-gray-300
        bg-white text-black
        px-4 py-2
        shadow-sm
        focus:ring-2 focus:ring-primary
        focus:outline-none
        sm:text-sm
      "
                            />
                        </div>

                        {/* MESSAGE */}
                        <div>
                            <label
                                className="block text-sm font-medium text-gray-700 mb-1"
                                htmlFor="message"
                            >
                                Your Message
                            </label>

                            <textarea
                                id="message"
                                name="message"
                                rows={4}
                                required
                                className="
        block w-full rounded-lg
        border border-gray-300
        bg-white text-black
        px-4 py-2
        shadow-sm
        focus:ring-2 focus:ring-primary
        focus:outline-none
        sm:text-sm
      "
                            ></textarea>
                        </div>

                        {/* BUTTON */}
                        <button
                            type="submit"
                            className="
      flex w-full items-center justify-center
      h-12 px-6 rounded-lg
      bg-primary text-white
      font-bold text-base
      cursor-pointer
      hover:opacity-90
      transition-opacity
      focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2
    "
                        >
                            Send Message
                        </button>
                    </form>

                </div>

            </div>
        </>

    );
};

export default Page;