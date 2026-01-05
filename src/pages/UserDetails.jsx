import Header from "../components/Header";
import Navbar from "../components/Navbar";

export default function UserDetails() {
    // UI-only mock data (matches table look)
    const users = [
        {
            id: 1,
            empId: "kkkhiughv",
            name: "Aman",
            mobile: "546464564",
            email: "aryaman889@gmail.com",
            ext: "4464",
            dept: "kjso",
        },
        {
            id: 2,
            empId: "45",
            name: "bablu",
            mobile: "985562365",
            email: "aryaman889@gmail.com",
            ext: "12",
            dept: "electronics",
        },
        {
            id: 3,
            empId: "46",
            name: "Vivek kumar",
            mobile: "985653256",
            email: "vivek123@gmail.com",
            ext: "5",
            dept: "mechanical",
        },
    ];

    return (
        <>
            <Header />
            <Navbar />

            {/* Page Title */}
            <div className="bg-white border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <h1 className="text-2xl font-semibold text-blue-600 text-center">
                        User Details
                    </h1>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row md:items-center gap-6">

                    {/* Department Filter */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                        <label className="font-semibold">
                            Department:
                        </label>
                        <select className="border rounded px-4 py-2 w-full sm:w-60">
                            <option>--Select Department--</option>
                        </select>
                    </div>

                    {/* Employee ID Search */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 md:ml-auto w-full md:w-auto">
                        <label className="font-semibold">
                            Employee ID:
                        </label>
                        <input
                            type="text"
                            placeholder="Enter the Employee'ID'"
                            className="border rounded px-4 py-2 w-full sm:w-64"
                        />
                        <button className="bg-green-600 text-white px-6 py-2 rounded">
                            Search
                        </button>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
                <div className="overflow-x-auto bg-white shadow border">
                    <table className="w-full border-collapse">

                        <thead className="bg-slate-700 text-white text-left">
                            <tr>
                                <Th>Sr.No.</Th>
                                <Th>Employee'ID'</Th>
                                <Th>User Name</Th>
                                <Th>Mobile No.</Th>
                                <Th>Email(Official)</Th>
                                <Th>Extension No.</Th>
                                <Th>Department</Th>
                                <Th>Image</Th>
                                <Th></Th>
                            </tr>
                        </thead>

                        <tbody>
                            {users.map((u, i) => (
                                <tr
                                    key={u.id}
                                    className="border-b hover:bg-gray-50 text-sm"
                                >
                                    <Td>{i + 1}</Td>
                                    <Td className="text-blue-600 font-semibold">
                                        {u.empId}
                                    </Td>
                                    <Td className="font-semibold">
                                        {u.name}
                                    </Td>
                                    <Td>{u.mobile}</Td>
                                    <Td className="text-blue-600">
                                        {u.email}
                                    </Td>
                                    <Td>{u.ext}</Td>
                                    <Td className="font-semibold text-teal-700">
                                        {u.dept}
                                    </Td>
                                    <Td></Td>
                                    <Td>
                                        <button className="bg-cyan-600 text-white px-4 py-1 rounded">
                                            Update
                                        </button>
                                    </Td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                </div>
            </div>
        </>
    );
}

/* Table Head */
function Th({ children }) {
    return (
        <th className="border border-slate-600 px-3 py-2">
            {children}
        </th>
    );
}

/* Table Cell */
function Td({ children, className = "" }) {
    return (
        <td className={`border border-slate-300 px-3 py-2 ${className}`}>
            {children}
        </td>
    );
}
