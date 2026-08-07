import { Link } from "react-router-dom";

const menuItems = [
  { label: "Dashboard", path: "/" },
  { label: "Products", path: "/products" },
  { label: "AI Studio", path: "#" },
  { label: "Validation", path: "#" },
  { label: "Analytics", path: "#" },
  { label: "Settings", path: "#" },
];

function Sidebar() {
  return (
    <aside className="flex h-screen w-64 flex-col bg-slate-900 text-white">
      <div className="border-b border-slate-800 px-6 py-5">
        <h2 className="text-xl font-bold">NexaIntel AI</h2>
      </div>

      <nav className="flex-1 p-4">
        {menuItems.map((item) => (
          <Link
            key={item.label}
            to={item.path}
            className="mb-2 block w-full rounded-lg px-4 py-3 transition hover:bg-slate-800"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;