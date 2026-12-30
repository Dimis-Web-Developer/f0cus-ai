import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-5 border-b border-focus-border">

      <Link to="/" className="text-2xl font-bold">
        Focus<span className="text-focus-blue">AI</span>
      </Link>

      <div className="flex items-center gap-8">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>

        <Link
          to="/ai-studio"
          className="bg-focus-blue px-5 py-2 rounded-lg"
        >
          Launch Studio
        </Link>
      </div>

    </nav>
  );
};

export default Navbar;