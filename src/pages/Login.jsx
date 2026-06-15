import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFromData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFromData({
      ...formData,
      [name]: value,
    });
  };

  const validate = () => {
    let error = {};
    if (!formData.email) {
      error.email = "Email is required";
    }
    if (!formData.password) {
      error.password = "Password is required ";
    }
    setErrors(error);
    return Object.keys(error).length === 0;
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;
    const role = formData.email === "admin@gamil.com" ? "admin" : "user";
    login({
      email: formData.email,
      role,
    });
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-100">
      <div className="bg-white shadow-lg rounded-lg w-full max-w-md p-8">
        <h1 className="text-3xl font-bold text-center mb-6">Login</h1>
        <form onSubmit={onSubmit}>
          <div className="mb-4">
            <label className="block mb-2 font-medium">Email</label>
            <input
              type="text"
              name="email"
              value={formData.email}
              placeholder="Email"
              onChange={handleChange}
              className="w-full  border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {
                errors.email && (
                    <p className="text-red-500 text-sm  mt-1">{errors.email}</p>
                )
            }
          </div>
          <div>
            <label htmlFor="">
              <input
                type="password"
                name="password"
                id=""
                value={formData.password}
                placeholder="Password"
                onChange={handleChange}
                className="w-full  border rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </label>
          </div>
          <button type="submit" className="w-full bg-blue-500 text-white py-3 rounded-md mt-4" >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
