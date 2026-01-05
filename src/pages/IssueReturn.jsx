import Header from "../components/Header";
import Navbar from "../components/Navbar";

export default function IssueReturn() {
    return (
        <>
            <Header />
            <Navbar />

            {/* Page Title */}
            <div className="bg-white border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <h1 className="text-3xl font-semibold text-gray-900 text-center">
                        Issue/Return Book
                    </h1>
                </div>
            </div>

            {/* Main Content */}
            <div className="bg-gray-100 min-h-screen">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

                    {/* Reader Section */}
                    <div className="mb-6">
                        <h2 className="font-semibold text-gray-800 mb-3">
                            UHF Reader To Read Book :
                        </h2>

                        <div className="flex flex-wrap gap-3 mb-4">
                            <button className="bg-blue-600 text-white px-4 py-2 rounded">
                                Connect
                            </button>
                            <button className="bg-red-500 text-white px-4 py-2 rounded">
                                Disconnect
                            </button>
                            <button className="bg-gray-800 text-white px-4 py-2 rounded">
                                Clear Book
                            </button>
                        </div>

                        {/* Record Bar */}
                        <div className="border px-3 py-2 text-sm text-gray-700 bg-white">
                            No Record Found
                        </div>
                    </div>

                    {/* User Card */}
                    <div className="bg-white border rounded shadow p-6 max-w-4xl mx-auto">

                        {/* User RFID Row */}
                        <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-6 mb-6">
                            <label className="md:w-40 font-semibold text-blue-500">
                                User RFID :
                            </label>
                            <input
                                type="text"
                                placeholder="Enter User RFID"
                                className="flex-1 border border-gray-300 rounded px-4 py-2"
                            />
                        </div>

                        {/* User Details */}
                        <div className="space-y-3 mb-6">
                            <Detail label="Employee ID :" />
                            <Detail label="User Name :" />
                            <Detail label="Department :" />
                            <Detail label="Image :" />
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 mt-6">
                            <button className="bg-green-600 text-white px-6 py-2 rounded">
                                Issue Book
                            </button>
                            <button className="bg-yellow-400 text-black px-6 py-2 rounded">
                                Return Book
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}

/* Reusable display row */
function Detail({ label }) {
    return (
        <div className="flex flex-col sm:flex-row gap-1 sm:gap-6">
            <span className="sm:w-40 font-semibold text-gray-800">
                {label}
            </span>
            <span className="text-gray-600"> </span>
        </div>
    );
}
