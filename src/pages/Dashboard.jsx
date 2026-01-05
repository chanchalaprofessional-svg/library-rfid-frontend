import Header from "../components/Header";
import Navbar from "../components/Navbar";

export default function Dashboard() {
    return (
        <>
            <Header />
            <Navbar />

            {/* Page Title + Search */}
            <div className="bg-white border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row md:justify-between md:items-center gap-4">
                    <h1 className="text-3xl font-semibold text-gray-900">
                        Report Dashboard
                    </h1>

                    <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
                        <input
                            type="text"
                            placeholder="Enter the Accn/Sheet No"
                            className="border rounded px-4 py-2 w-full sm:w-64"
                        />
                        <button className="bg-gray-600 text-white px-6 py-2 rounded">
                            Search
                        </button>
                    </div>
                </div>
            </div>

            {/* Dashboard Cards */}
            <div className="bg-gray-100 min-h-screen">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">

                        {/* Registered Books */}
                        <Card
                            title="Registered Books"
                            value="16"
                            bg="bg-green-600"
                        />

                        {/* Books Issue History */}
                        <Card
                            title="Books Issue History"
                            value="8"
                            bg="bg-gray-800"
                        />

                        {/* Issue / Return Report */}
                        <Card
                            title="Issue/Return Report"
                            value="0/4"
                            bg="bg-yellow-400"
                            textColor="text-black"
                        />

                        {/* Registered Users */}
                        <Card
                            title="Registered Users"
                            value="20"
                            bg="bg-green-600"
                        />

                    </div>
                </div>
            </div>
        </>
    );
}

/* Card Component */
function Card({ title, value, bg, textColor = "text-white" }) {
    return (
        <div className={`${bg} ${textColor} rounded shadow-lg p-6 h-40 relative`}>
            <h2 className="text-xl font-medium">
                {title}
            </h2>

            <span className="absolute bottom-6 right-6 text-2xl font-semibold">
                {value}
            </span>
        </div>
    );
}
