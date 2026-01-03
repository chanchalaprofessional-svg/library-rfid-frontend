import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import BooksRegistration from "./pages/BooksRegistration";
import UserRegistration from "./pages/UserRegistration";
import IssueReturn from "./pages/IssueReturn";
import UserDetails from "./pages/UserDetails";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/books" element={<BooksRegistration />} />
        <Route path="/users" element={<UserRegistration />} />
        <Route path="/issue-return" element={<IssueReturn />} />
        <Route path="/user-details" element={<UserDetails />} />
      </Routes>
    </BrowserRouter>
  );
}
