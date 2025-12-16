// components/layout/Sidebar.jsx
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  const menuItems = [
    { path: "/patients", label: "Patients", icon: "👤" },
    { path: "/analytics", label: "Analytics", icon: "📊" },
  ];

  return (
    <div className="w-64 bg-gray-900 min-h-screen">
      {/* Header - BIEN contenu dans la sidebar */}
      <div className="p-5 border-b border-gray-700">
        <h2 className="text-xl font-bold text-white">FHIR Dashboard</h2>
        <p className="text-gray-400 text-sm mt-1">Health System</p>
      </div>

      {/* Navigation - Boutons BLANCS */}
      <nav className="p-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg mb-2 transition-all ${
                isActive 
                  ? 'bg-white text-gray-900 font-semibold shadow' // BLANC pour actif
                  : 'text-white hover:bg-gray-800' // Blanc pour inactif
              }`
            }
          >
            <span className="mr-3">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};

export default Sidebar;