import { useState } from "react";
import Header from "../components/Header";
import Navbar from "../components/Navbar";

export default function UserRegistration() {
    const [formData, setFormData] = useState({
        userRfid: "",
        employeeId: "",
        name: "",
        mobile: "",
        extension: "",
        email: "",
        department: "",
        image: null,
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleClear = () => {
        setFormData({
            userRfid: "",
            employeeId: "",
            name: "",
            mobile: "",
            extension: "",
            email: "",
            department: "",
            image: null,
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
                        User Registration
                    </h1>
                </div>
            </div>

            {/* Form Section */}
            <div className="bg-gray-100 min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    <div className="bg-white p-6 sm:p-10 shadow rounded">

                        <div className="space-y-6">

                            <Row
                                label="User RFID No"
                                required
                                name="userRfid"
                                value={formData.userRfid}
                                onChange={handleChange}
                                placeholder="Enter User RFID No"
                            />

                            <Row
                                label="Employee ID"
                                required
                                name="employeeId"
                                value={formData.employeeId}
                                onChange={handleChange}
                                placeholder="Enter Employee ID"
                            />

                            <Row
                                label="Name"
                                required
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter Name"
                            />

                            <Row
                                label="Mobile No"
                                name="mobile"
                                value={formData.mobile}
                                onChange={handleChange}
                                placeholder="Enter Mobile No."
                            />

                            <Row
                                label="Extension No"
                                name="extension"
                                value={formData.extension}
                                onChange={handleChange}
                                placeholder="Enter Extension No."
                            />

                            <Row
                                label="Official Email ID"
                                required
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter Official Email ID"
                            />

                            <Row
                                label="Department"
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                                placeholder="Enter Department"
                            />

                            {/* Upload Image Row */}
                            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6">
                                <label className="md:w-48 font-medium text-gray-800">
                                    Upload Image :
                                </label>
                                <input type="file" />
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
