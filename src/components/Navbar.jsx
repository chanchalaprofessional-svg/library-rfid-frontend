import { NavLink } from "react-router-dom";

const navItems = [
    { name: "Dashboard", path: "/" },
    { name: "Books Registration", path: "/books" },
    { name: "User Registration", path: "/users" },
    { name: "Issue / Return", path: "/issue-return" },
    { name: "User Details", path: "/user-details" },
];

export default function Navbar() {
    return (
        <nav className="bg-gray-800 text-white">
            <div className="max-w-7xl mx-auto px-6">
                <ul className="flex gap-6 h-12 items-center">
                    {navItems.map((item) => (
                        <li key={item.path}>
                            <NavLink
                                to={item.path}
                                end
                                className={({ isActive }) =>
                                    `px-3 py-2 rounded text-sm font-medium ${isActive
                                        ? "bg-yellow-400 text-black"
                                        : "hover:bg-gray-700"
                                    }`
                                }
                            >
                                {item.name}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </div>
        </nav>
    );
}
