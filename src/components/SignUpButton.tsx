import { Link } from "react-router-dom";

export const SignUpButton = () => {
  return (
    <Link to="/register" className="bg-transparent border-2 border-white text-white px-5 py-2.5 rounded-full font-semibold hover:bg-white/10 transition-all text-sm">
      Sign Up
    </Link>
  );
};
