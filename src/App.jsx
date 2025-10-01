import logo from "./assets/logo.png";
import { useState, useEffect } from "react";
import { auth } from "./firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";

// Login/Signup Form Component - moved outside App to prevent re-creation
const LoginForm = ({
  isSignup,
  formData,
  handleInputChange,
  handleSubmit,
  error,
  setIsSignup,
}) => (
  <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
    <div className="sm:mx-auto sm:w-full sm:max-w-md">
      <div className="flex justify-center">
        <img className="h-12 w-auto" src={logo} alt="SuperCMMS" />
      </div>
      <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
        {isSignup ? "Create Account" : "Login"}
      </h2>
    </div>

    <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
      <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
        <form className="space-y-6" onSubmit={handleSubmit}>
          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}
          {isSignup && (
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-gray-700"
              >
                Full Name *
              </label>
              <div className="mt-1">
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="Enter your full name"
                />
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email *
            </label>
            <div className="mt-1">
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Enter your email"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password *
            </label>
            <div className="mt-1">
              <input
                id="password"
                name="password"
                type="password"
                autoComplete={isSignup ? "new-password" : "current-password"}
                required
                value={formData.password}
                onChange={handleInputChange}
                className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder={
                  isSignup ? "Create a password" : "Enter your password"
                }
              />
            </div>
          </div>

          {isSignup && (
            <>
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-medium text-gray-700"
                >
                  Confirm Password *
                </label>
                <div className="mt-1">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-md placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    placeholder="Confirm your password"
                  />
                </div>
              </div>
            </>
          )}

          <div>
            <button
              type="submit"
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              {isSignup ? "Create Account" : "Login"}
            </button>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={() => setIsSignup(!isSignup)}
              className="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              {isSignup
                ? "Already have an account? Login"
                : "New Account Signup"}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
);

function App() {
  const [currentPage, setCurrentPage] = useState("assets");
  const [currentSettingsPage, setCurrentSettingsPage] = useState("profile");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [showSettingsSubmenu, setShowSettingsSubmenu] = useState(false);
  const [showBillingModal, setShowBillingModal] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [locationData, setLocationData] = useState({
    locationName: "",
    address: "",
    city: "",
    pinZipCode: "",
    timeZone: "Jordan, Asia/Amman, UTC +03:00",
    contactPersonName: "",
    contactEmail: "",
    mobile: "",
    otherPhone: "",
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLocationInputChange = (e) => {
    setLocationData({
      ...locationData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLocationSubmit = (e) => {
    e.preventDefault();
    console.log("Location data:", locationData);
    alert("Location added successfully!");
    setShowLocationModal(false);
    setLocationData({
      locationName: "",
      address: "",
      city: "",
      pinZipCode: "",
      timeZone: "Jordan, Asia/Amman, UTC +03:00",
      contactPersonName: "",
      contactEmail: "",
      mobile: "",
      otherPhone: "",
    });
  };

  // Firebase Authentication Functions
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (isSignup) {
        // Handle signup with Firebase
        if (formData.password !== formData.confirmPassword) {
          setError("Passwords do not match");
          return;
        }

        const userCredential = await createUserWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );

        console.log("User created:", userCredential.user);
        alert("Account created successfully! You can now login.");
        setIsSignup(false);
        setFormData({ name: "", email: "", password: "", confirmPassword: "" });
      } else {
        // Handle login with Firebase
        const userCredential = await signInWithEmailAndPassword(
          auth,
          formData.email,
          formData.password
        );

        console.log("User logged in:", userCredential.user);
        setIsLoggedIn(true);
        setFormData({ name: "", email: "", password: "", confirmPassword: "" });
      }
    } catch (error) {
      console.error("Authentication error:", error);
      setError(error.message);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setIsLoggedIn(false);
      setCurrentPage("assets");
      setUser(null);
    } catch (error) {
      console.error("Logout error:", error);
      setError(error.message);
    }
  };

  // Firebase Auth State Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
        setIsLoggedIn(true);
      } else {
        setUser(null);
        setIsLoggedIn(false);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const navigationItems = [
    { id: "assets", label: "Assets", icon: "category" },
    { id: "wo", label: "WO", icon: "fact_check" },
    { id: "inventory", label: "Inventory", icon: "build_circle" },
    { id: "reports", label: "Reports", icon: "pie_chart" },
    { id: "settings", label: "Settings", icon: "settings", hasSubmenu: true },
  ];

  const settingsSubmenuItems = [
    {
      id: "profile",
      label: "Profile",
      icon: "person",
    },
    {
      id: "users",
      label: "Users & Permissions",
      icon: "group",
    },
    {
      id: "manufacturers",
      label: "Manufacturers",
      icon: "business",
    },
    {
      id: "vendors",
      label: "Vendors",
      icon: "store",
    },
    {
      id: "billing",
      label: "Billing",
      icon: "payment",
    },
    {
      id: "api",
      label: "API",
      icon: "api",
    },
  ];

  const handleNavigation = (item) => {
    if (item.hasSubmenu) {
      setShowSettingsSubmenu(!showSettingsSubmenu);
    } else {
      setCurrentPage(item.id);
      setShowSettingsSubmenu(false);
    }
  };

  const handleSettingsNavigation = (subItem) => {
    setCurrentPage("settings");
    setCurrentSettingsPage(subItem.id);
    setShowSettingsSubmenu(false);
  };

  // Main Dashboard Component
  const Dashboard = () => (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg">
        <div className="p-4">
          <img className="h-8 w-auto" src={logo} alt="SuperCMMS" />
        </div>
        <nav className="mt-8">
          <ul className="space-y-2">
            {navigationItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavigation(item)}
                  className={`w-full flex items-center px-4 py-2 text-left text-sm font-medium rounded-md transition-colors ${
                    currentPage === item.id
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <span className="material-icons mr-3 text-lg">
                    {item.icon}
                  </span>
                  {item.label}
                  {item.hasSubmenu && (
                    <span className="material-icons ml-auto text-sm">
                      {showSettingsSubmenu ? "expand_less" : "expand_more"}
                    </span>
                  )}
                </button>

                {/* Settings Submenu */}
                {item.hasSubmenu && showSettingsSubmenu && (
                  <ul className="ml-4 mt-2 space-y-1">
                    {settingsSubmenuItems.map((subItem) => (
                      <li key={subItem.id}>
                        <button
                          onClick={() => handleSettingsNavigation(subItem)}
                          className={`w-full flex items-center px-4 py-2 text-left text-sm rounded-md transition-colors ${
                            currentPage === "settings" &&
                            currentSettingsPage === subItem.id
                              ? "bg-blue-100 text-blue-700"
                              : "text-gray-500 hover:bg-gray-50"
                          }`}
                        >
                          <span className="material-icons mr-3 text-base">
                            {subItem.icon}
                          </span>
                          {subItem.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="border-t border-gray-200 pt-2 mt-4">
              <button
                onClick={handleLogout}
                className="w-full flex items-center px-4 py-2 text-left text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
              >
                <span className="material-icons mr-3 text-lg">
                  power_settings_new
                </span>
                Logout
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        {currentPage === "assets" && (
          <div>
            <div className="mb-6">
              <button
                onClick={() => setShowLocationModal(true)}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <span className="material-icons mr-2">public</span>
                Add New Location
              </button>
            </div>

            <div className="mb-6">
              <button
                onClick={() =>
                  window.open(
                    "https://docs.supercmms.com/getting-started",
                    "_blank",
                    "noopener,noreferrer"
                  )
                }
                className="text-blue-600 hover:text-blue-800 underline bg-transparent border-none cursor-pointer p-0"
              >
                Learn SuperCMMS in 90 Seconds
              </button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow">
              <p className="text-gray-600">
                SuperCMMS is fully free for 3 users.{" "}
                <button
                  onClick={() =>
                    window.open(
                      "https://app.supercmms.com/home/settings/users",
                      "_blank",
                      "noopener,noreferrer"
                    )
                  }
                  className="text-blue-600 hover:text-blue-800 underline bg-transparent border-none cursor-pointer p-0"
                >
                  Invite your team from here.
                </button>
              </p>
            </div>
          </div>
        )}

        {currentPage === "wo" && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">
              Work Orders
            </h1>
            <div className="bg-white p-6 rounded-lg shadow">
              <p className="text-gray-600">
                Work Orders management coming soon...
              </p>
            </div>
          </div>
        )}

        {currentPage === "inventory" && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">
              Warehouses
            </h1>

            {/* Tabs */}
            <div className="mb-6">
              <div className="border-b border-gray-200">
                <nav className="-mb-px flex space-x-8">
                  <button className="border-blue-500 text-blue-600 whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex items-center">
                    <span className="material-icons mr-2 text-sm">home</span>
                    Default Warehouse
                  </button>
                  <button className="border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 whitespace-nowrap py-2 px-1 border-b-2 font-medium text-sm flex items-center">
                    <span className="material-icons mr-2 text-sm">build</span>
                    Parts
                  </button>
                </nav>
              </div>
            </div>

            {/* Search and Actions */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex-1 max-w-md">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search Parts"
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                  <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                    search
                  </span>
                </div>
              </div>
              <div className="flex space-x-3">
                <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                  <span className="material-icons mr-2">add</span>+ Add Stock
                </button>
                <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                  <span className="material-icons mr-2">add</span>+ Create New
                  Part
                </button>
              </div>
            </div>

            {/* Parts Table */}
            <div className="bg-white rounded-lg shadow overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Action
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Part
                      <span className="material-icons ml-1 text-xs">
                        unfold_more
                      </span>
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Make
                      <span className="material-icons ml-1 text-xs">
                        unfold_more
                      </span>
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Model
                      <span className="material-icons ml-1 text-xs">
                        unfold_more
                      </span>
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Part Type
                      <span className="material-icons ml-1 text-xs">
                        unfold_more
                      </span>
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Quantity
                      <span className="material-icons ml-1 text-xs">
                        unfold_more
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  <tr>
                    <td colSpan="6" className="px-6 py-12 text-center">
                      <div className="flex flex-col items-center">
                        <span className="material-icons text-6xl text-gray-300 mb-4">
                          inventory_2
                        </span>
                        <p className="text-gray-500 text-lg">No Data</p>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {currentPage === "reports" && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Reports</h1>
            <div className="bg-white p-6 rounded-lg shadow">
              <p className="text-gray-600">
                Reports and analytics coming soon...
              </p>
            </div>
          </div>
        )}

        {currentPage === "settings" && (
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>

            {/* Settings Sub-navigation */}
            <div className="mb-6">
              <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
                {settingsSubmenuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setCurrentSettingsPage(item.id)}
                    className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                      currentSettingsPage === item.id
                        ? "bg-white text-blue-600 shadow-sm"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    <span className="material-icons mr-2 text-base">
                      {item.icon}
                    </span>
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Settings Content */}
            {currentSettingsPage === "profile" && (
              <div className="space-y-6">
                <div className="flex items-center mb-6">
                  <span className="material-icons mr-2 text-2xl text-gray-600">
                    person
                  </span>
                  <h2 className="text-xl font-semibold text-gray-900">
                    Profile
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-lg shadow">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-medium text-gray-900">
                        Your Name
                      </h3>
                      <button className="text-gray-400 hover:text-gray-600">
                        <span className="material-icons">edit</span>
                      </button>
                    </div>
                    <input
                      type="text"
                      value="Mohamed Santawi"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      readOnly
                    />
                  </div>

                  <div className="bg-white p-6 rounded-lg shadow">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-medium text-gray-900">
                        Company Name
                      </h3>
                      <button className="text-gray-400 hover:text-gray-600">
                        <span className="material-icons">edit</span>
                      </button>
                    </div>
                    <input
                      type="text"
                      value="Asec"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      readOnly
                    />
                  </div>

                  <div className="bg-white p-6 rounded-lg shadow">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-medium text-gray-900">
                        Company ID
                      </h3>
                      <button className="text-gray-400 hover:text-gray-600">
                        <span className="material-icons">content_copy</span>
                      </button>
                    </div>
                    <input
                      type="text"
                      value="1757928734160663908"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
                      readOnly
                    />
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">
                    Company Defaults
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-sm font-medium text-gray-700">
                          Currency
                        </label>
                        <button className="text-gray-400 hover:text-gray-600">
                          <span className="material-icons">edit</span>
                        </button>
                      </div>
                      <input
                        type="text"
                        placeholder="Enter currency"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <div className="flex items-center mb-2">
                        <label className="text-sm font-medium text-gray-700">
                          Skip Days
                        </label>
                        <span className="material-icons ml-1 text-gray-400 text-sm">
                          info
                        </span>
                      </div>
                      <div className="flex space-x-2">
                        {["M", "T", "W", "T", "F", "S", "S"].map(
                          (day, index) => (
                            <label key={index} className="flex items-center">
                              <input
                                type="checkbox"
                                className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                              />
                              <span className="ml-1 text-sm text-gray-700">
                                {day}
                              </span>
                            </label>
                          )
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentSettingsPage === "users" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <span className="material-icons mr-2 text-2xl text-gray-600">
                      group
                    </span>
                    <h2 className="text-xl font-semibold text-gray-900">
                      Users & Permissions
                    </h2>
                  </div>
                  <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                    <span className="material-icons mr-2">person_add</span>
                    Invite User
                  </button>
                </div>

                <div className="bg-white rounded-lg shadow overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Role
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Time
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      <tr>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          Mohamed Santawi (You)
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          mosantawi@gmail.com
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          Creator - Admin
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          Accepted
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          15-Sep-2025 12:32 PM
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <span className="material-icons text-gray-400">
                            more_vert
                          </span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {currentSettingsPage === "manufacturers" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <span className="material-icons mr-2 text-2xl text-gray-600">
                      business
                    </span>
                    <h2 className="text-xl font-semibold text-gray-900">
                      Manufacturers
                    </h2>
                  </div>
                  <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                    <span className="material-icons mr-2">person_add</span>+ Add
                    Manufacturer
                  </button>
                </div>

                <div className="bg-white rounded-lg shadow overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Contact Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Mobile
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Phone
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          City
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white">
                      <tr>
                        <td colSpan="7" className="px-6 py-12 text-center">
                          <div className="flex flex-col items-center">
                            <span className="material-icons text-6xl text-gray-300 mb-4">
                              inbox
                            </span>
                            <p className="text-gray-500 text-lg">No Data</p>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {currentSettingsPage === "vendors" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <span className="material-icons mr-2 text-2xl text-gray-600">
                      store
                    </span>
                    <h2 className="text-xl font-semibold text-gray-900">
                      Vendors
                    </h2>
                  </div>
                  <button className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700">
                    <span className="material-icons mr-2">person_add</span>+ Add
                    Vendor
                  </button>
                </div>

                <div className="bg-white rounded-lg shadow overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Contact Name
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Email
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Mobile
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Phone
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          City
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white">
                      <tr>
                        <td colSpan="7" className="px-6 py-12 text-center">
                          <div className="flex flex-col items-center">
                            <span className="material-icons text-6xl text-gray-300 mb-4">
                              inbox
                            </span>
                            <p className="text-gray-500 text-lg">No Data</p>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {currentSettingsPage === "billing" && (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <span className="material-icons mr-2 text-2xl text-gray-600">
                      payment
                    </span>
                    <h2 className="text-xl font-semibold text-gray-900">
                      Billing
                    </h2>
                  </div>
                  <button
                    onClick={() => setShowBillingModal(true)}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                  >
                    <span className="material-icons mr-2">play_arrow</span>
                    Enable Billing
                  </button>
                </div>

                <div className="bg-white rounded-lg shadow overflow-hidden">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          No.
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Invoice Date
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Invoice Amount
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white">
                      <tr>
                        <td colSpan="3" className="px-6 py-12 text-center">
                          <div className="flex flex-col items-center">
                            <span className="material-icons text-6xl text-gray-300 mb-4">
                              receipt
                            </span>
                            <p className="text-gray-500 text-lg">No Invoices</p>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {currentSettingsPage === "api" && (
              <div>
                <div className="flex items-center mb-6">
                  <span className="material-icons mr-2 text-2xl text-gray-600">
                    api
                  </span>
                  <h2 className="text-xl font-semibold text-gray-900">API</h2>
                </div>

                <div className="bg-white p-8 rounded-lg shadow text-center">
                  <div className="max-w-md mx-auto">
                    <p className="text-gray-600 text-lg mb-4">
                      You are currently on a Free Plan.
                    </p>
                    <p className="text-gray-600 text-lg mb-6">
                      Please switch to the Paid Plan to enable APIs.
                    </p>
                    <button className="text-blue-600 hover:text-blue-800 underline bg-transparent border-none cursor-pointer">
                      Paid Plan
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );

  // Location Modal Component
  const LocationModal = () =>
    showLocationModal && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          {/* Modal Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <button
              onClick={() => setShowLocationModal(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <span className="material-icons text-2xl">close</span>
            </button>
            <h2 className="text-xl font-semibold text-gray-900">
              Add New Location
            </h2>
            <div className="w-8"></div> {/* Spacer for centering */}
          </div>

          {/* Modal Content */}
          <form onSubmit={handleLocationSubmit} className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Left Column */}
              <div className="space-y-4">
                {/* Location Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location Name *
                  </label>
                  <div className="relative">
                    <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                      public
                    </span>
                    <input
                      type="text"
                      name="locationName"
                      value={locationData.locationName}
                      onChange={handleLocationInputChange}
                      required
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter location name"
                    />
                  </div>
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Address
                  </label>
                  <div className="relative">
                    <span className="material-icons absolute left-3 top-3 text-gray-400 text-lg">
                      home
                    </span>
                    <textarea
                      name="address"
                      value={locationData.address}
                      onChange={handleLocationInputChange}
                      rows={3}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter address"
                    />
                  </div>
                </div>

                {/* City */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    City
                  </label>
                  <div className="relative">
                    <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                      place
                    </span>
                    <input
                      type="text"
                      name="city"
                      value={locationData.city}
                      onChange={handleLocationInputChange}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter city"
                    />
                  </div>
                </div>

                {/* PIN/ZIP Code */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    PIN / ZIP Code
                  </label>
                  <div className="relative">
                    <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                      pin
                    </span>
                    <input
                      type="text"
                      name="pinZipCode"
                      value={locationData.pinZipCode}
                      onChange={handleLocationInputChange}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter PIN/ZIP code"
                    />
                  </div>
                </div>

                {/* Time Zone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Time Zone *
                  </label>
                  <div className="relative">
                    <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                      schedule
                    </span>
                    <select
                      name="timeZone"
                      value={locationData.timeZone}
                      onChange={handleLocationInputChange}
                      required
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="Jordan, Asia/Amman, UTC +03:00">
                        Jordan, Asia/Amman, UTC +03:00
                      </option>
                      <option value="United States, America/New_York, UTC -05:00">
                        United States, America/New_York, UTC -05:00
                      </option>
                      <option value="United Kingdom, Europe/London, UTC +00:00">
                        United Kingdom, Europe/London, UTC +00:00
                      </option>
                      <option value="India, Asia/Kolkata, UTC +05:30">
                        India, Asia/Kolkata, UTC +05:30
                      </option>
                      <option value="Australia, Australia/Sydney, UTC +10:00">
                        Australia, Australia/Sydney, UTC +10:00
                      </option>
                    </select>
                  </div>
                  <div className="mt-2 text-sm text-red-600">
                    <p>Work orders are created in this timezone.</p>
                    <p>Timezone cannot be changed once set.</p>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="space-y-4">
                {/* Contact Person Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Contact Person Name
                  </label>
                  <div className="relative">
                    <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                      person
                    </span>
                    <input
                      type="text"
                      name="contactPersonName"
                      value={locationData.contactPersonName}
                      onChange={handleLocationInputChange}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter contact person name"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Email
                  </label>
                  <div className="relative">
                    <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                      email
                    </span>
                    <input
                      type="email"
                      name="contactEmail"
                      value={locationData.contactEmail}
                      onChange={handleLocationInputChange}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter email address"
                    />
                  </div>
                </div>

                {/* Mobile */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Mobile
                  </label>
                  <div className="relative">
                    <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                      phone_android
                    </span>
                    <input
                      type="tel"
                      name="mobile"
                      value={locationData.mobile}
                      onChange={handleLocationInputChange}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter mobile number"
                    />
                  </div>
                </div>

                {/* Other Phone */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Other Phone
                  </label>
                  <div className="relative">
                    <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                      phone
                    </span>
                    <input
                      type="tel"
                      name="otherPhone"
                      value={locationData.otherPhone}
                      onChange={handleLocationInputChange}
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Enter other phone number"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-center mt-8">
              <button
                type="submit"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                <span className="material-icons mr-2">save</span>
                Save Location
              </button>
            </div>
          </form>
        </div>
      </div>
    );

  // Billing Modal Component
  const BillingModal = () =>
    showBillingModal && (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
          {/* Modal Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <button
              onClick={() => setShowBillingModal(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <span className="material-icons text-2xl">close</span>
            </button>
            <h2 className="text-xl font-semibold text-gray-900">
              Billing Details
            </h2>
            <div className="w-8"></div> {/* Spacer for centering */}
          </div>

          {/* Modal Content */}
          <div className="p-6">
            {/* Current Plan */}
            <div className="mb-6">
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                Current Plan: FREE
              </h3>
              <p className="text-gray-600 mb-4">
                To move to the paid plan,{" "}
                <button className="text-blue-600 hover:text-blue-800 underline bg-transparent border-none cursor-pointer">
                  paid plan.
                </button>
              </p>
              <div className="space-y-2 text-sm text-gray-600">
                <p>1. Add company details.</p>
                <p>2. Click 'Enable Billing'.</p>
              </div>
            </div>

            {/* Company Details */}
            <div className="border-t pt-6">
              <div className="flex items-center mb-4">
                <span className="material-icons mr-2 text-gray-600">lock</span>
                <h3 className="text-lg font-medium text-gray-900">
                  Company Details
                </h3>
              </div>
              <p className="text-red-600 text-sm mb-6">
                These details cannot be edited after saving
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Company Name *
                  </label>
                  <div className="relative">
                    <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                      business
                    </span>
                    <input
                      type="text"
                      placeholder="Enter Legal Company Name"
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tax ID *
                  </label>
                  <div className="relative">
                    <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                      description
                    </span>
                    <input
                      type="text"
                      placeholder="Company Tax ID (VAT, GST or oth..."
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    City / Country *
                  </label>
                  <div className="relative">
                    <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                      place
                    </span>
                    <input
                      type="text"
                      placeholder="Search City"
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Postal Code *
                  </label>
                  <div className="relative">
                    <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                      pin
                    </span>
                    <input
                      type="text"
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tax Rate
                  </label>
                  <div className="relative">
                    <span className="material-icons absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">
                      percent
                    </span>
                    <input
                      type="text"
                      value="--"
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50"
                      readOnly
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Enable Billing Button */}
            <div className="flex justify-center mt-8">
              <button
                onClick={() => setShowBillingModal(false)}
                className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
              >
                Enable Billing
                <span className="material-icons ml-2">play_arrow</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );

  // Show loading spinner while checking auth state
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {isLoggedIn ? (
        <Dashboard />
      ) : (
        <LoginForm
          isSignup={isSignup}
          formData={formData}
          handleInputChange={handleInputChange}
          handleSubmit={handleSubmit}
          error={error}
          setIsSignup={setIsSignup}
        />
      )}
      <LocationModal />
      <BillingModal />
    </>
  );
}

export default App;
