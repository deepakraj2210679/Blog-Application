import { Link,useLocation } from "react-router-dom"

const Header = () => {

  const location=useLocation();
  return (
    <header>
      <nav className="bg-gray-900 text-white">
        <div className="container mx-auto flex justify-between items-center p-4">
          <Link to={"/"} className="text-xl font-bold">
            My Blog
          </Link>

          {/* Mobile Menu Button */}
          <button className="lg:hidden p-2 rounded-md border border-gray-600">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>

          {/* Desktop Menu */}
          <ul className="hidden lg:flex gap-6 items-center">
            <li>
              <Link to={"/"} className="hover:text-gray-300">
                Home
              </Link>
            </li>
            <li>
              <Link to={"/"} className="hover:text-gray-300">
                Posts
              </Link>
            </li>
            <li>
              <Link to={"/about"} className="hover:text-gray-300" href="#">
                About
              </Link>
            </li>
            <li>
              <Link to={"/contact"}className="hover:text-gray-300" href="#">
                Contact
              </Link>
            </li>

            {/* Create Post Button */}
            {location.pathname !== "/createBlog" && (
              <li>
                <Link
                  to={"/createBlog"}
                  className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-white font-medium"
                >
                  + Create Post
                </Link>
              </li>
            )}

            <li>
          <button
            onClick={() => {
              // Clear user/session data here
              localStorage.removeItem("token"); // example
              window.location.href = "/login"; // redirect to login page
            }}
            className="bg-red-500 hover:bg-red-600 px-3 py-1.5 rounded-md text-white font-medium"
          >
            Logout
          </button>
        </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}

export { Header }
