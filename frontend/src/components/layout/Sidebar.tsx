const menuItems = [
  "Dashboard",
  "Products",
  "AI Studio",
  "Validation",
  "Analytics",
  "Settings",
];

function Sidebar() {
  return (
    <aside className="w-64 h-screen bg-slate-900 text-white flex flex-col">
      <div className="p-6 border-b border-slate-700">
        <h2 className="text-2xl font-bold text-blue-400">
          ProdIntel AI
        </h2>
      </div>

      <nav className="flex-1 p-4">
        {menuItems.map((item) => (
          <button
            key={item}
            className="w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800 transition mb-2"
          >
            {item}
          </button>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;