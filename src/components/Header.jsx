import logo from "../assets/logo_web.jpeg";

export default function Header() {
    return (
        <div className="bg-white border-b">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center">
                <img
                    src={logo}
                    alt="Library Logo"
                    className="h-12 sm:h-16 object-contain"
                />
            </div>
        </div>
    );
}
