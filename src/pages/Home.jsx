import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { logoutAction } from "../redux/authSlice";


const Home = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logoutAction());
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen text-center">
      <h1 className="text-3xl font-bold mb-4">Welcome to the App </h1>

      {user ? (
        <>
          <p className="mb-4">Hello, <span className="font-semibold">{user.name}</span> 👋</p>
          <p className="mb-4">Your role: <span className="font-semibold">{user.role}</span></p>
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Logout
          </button>
        </>
      ) : (
        <div className="flex gap-4">
          <Link
            to="/login"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Register
          </Link>
        </div>
      )}
    </div>
  );
};

export default Home;
