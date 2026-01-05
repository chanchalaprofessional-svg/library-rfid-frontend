import { useState } from "react";
import Header from "../components/Header";
import Navbar from "../components/Navbar";

export default function BooksRegistration() {
    const [formData, setFormData] = useState({
        bookRfid: "",
        rackId: "",
        accessionNo: "",
        bookName: "",
        price: "",
        issueDuration: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleClear = () => {
        setFormData({
            bookRfid: "",
            rackId: "",
            accessionNo: "",
            bookName: "",
            price: "",
            issueDuration: "",
        });
    };

    return (
        <>
            <Header />
            <Navbar />

            {/* Page Title */}
            <div className="bg-white border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <h1 className="text-3xl font-semibold text-gray-900">
                        Books Registration
                    </h1>
                </div>
            </div>

            {/* Form Section */}
            <div className="bg-gray-100 min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    <div className="bg-white p-6 sm:p-10 shadow rounded">

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

                            {/* LEFT COLUMN */}
                            <div className="space-y-6">
                                <Row
                                    label="Book RFID No"
                                    required
                                    name="bookRfid"
                                    value={formData.bookRfid}
                                    onChange={handleChange}
                                    placeholder="Enter Book RFID No"
                                />

                                <Row
                                    label="Rack ID"
                                    required
                                    name="rackId"
                                    value={formData.rackId}
                                    onChange={handleChange}
                                    placeholder="Enter Rack ID"
                                />

                                <Row
                                    label="Accession No"
                                    required
                                    name="accessionNo"
                                    value={formData.accessionNo}
                                    onChange={handleChange}
                                    placeholder="Enter Accession No"
                                />

                                <Row
                                    label="Book Name"
                                    required
                                    name="bookName"
                                    value={formData.bookName}
                                    onChange={handleChange}
                                    placeholder="Enter Book Name"
                                />

                                <Row
                                    label="Price (In Rs.)"
                                    required
                                    name="price"
                                    type="number"
                                    value={formData.price}
                                    onChange={handleChange}
                                    placeholder="Enter Price"
                                />
                            </div>

                            {/* RIGHT COLUMN */}
                            <div className="space-y-6">
                                <Row
                                    label="Book issue duration"
                                    required
                                    name="issueDuration"
                                    type="number"
                                    value={formData.issueDuration}
                                    onChange={handleChange}
                                    placeholder="Enter the no. of day"
                                />
                            </div>

                        </div>

                        {/* Buttons */}
                        <div className="mt-10 flex flex-col sm:flex-row gap-4">
                            <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-2 rounded">
                                Register
                            </button>
                            <button
                                onClick={handleClear}
                                className="bg-gray-500 hover:bg-gray-600 text-white px-8 py-2 rounded"
                            >
                                Clear
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

/* ===== Responsive Row ===== */
function Row({
    label,
    required,
    name,
    value,
    onChange,
    placeholder,
    type = "text",
}) {
    return (
        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
            <label className="md:w-48 font-medium text-gray-800">
                {label}
                {required && <span className="text-red-500 ml-1">*</span>}
            </label>
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className="flex-1 border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-400"
            />
        </div>
    );
}
