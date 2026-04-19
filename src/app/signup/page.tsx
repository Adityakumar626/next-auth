"use client";
import axios from "axios";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";
import Link from "next/link";
import toast from "react-hot-toast";

const signupPage = () => {
  const router = useRouter();
  const [user, setUser] = React.useState({
    email: "",
    password: "",
    username: "",
  });

  const [buttonDisabled, setButtonDisabled] = React.useState(true);
  const [loading, setLoading] = React.useState(false);

  const onSignup = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/signup", user);
      console.log(response);
      router.push("/login");
    } catch (error: any) {
      console.log(error.message);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (
      user.email.length > 0 &&
      user.password.length > 0 &&
      user.username.length > 0
    ) {
      setButtonDisabled(false);
    } else {
      setButtonDisabled(true);
    }
  }, [user]);

  return (
    <div className="bg-black text-white flex gap-2 flex-col items-center justify-center min-h-screen py-2">
      <h1 className="text-2xl">{loading ? "Processing" : "Signup"}</h1>
      <hr />
      <label htmlFor="username">username</label>
      <input
        className="p-2 bg-gray-100 rounded-2xl text-gray-800"
        type="text"
        id="username"
        value={user.username}
        onChange={(e) => {
          setUser({ ...user, username: e.target.value });
        }}
        placeholder="Enter a Username"
      />
      <label htmlFor="email">email</label>
      <input
        className="p-2 bg-gray-100 rounded-2xl text-gray-800"
        type="text"
        id="email"
        value={user.email}
        onChange={(e) => {
          setUser({ ...user, email: e.target.value });
        }}
        placeholder="Enter a email"
      />
      <label htmlFor="password">password</label>
      <input
        className="p-2 bg-gray-100 rounded-2xl text-gray-800"
        type="password"
        id="password"
        value={user.password}
        onChange={(e) => {
          setUser({ ...user, password: e.target.value });
        }}
        placeholder="Enter a password"
      />
      <div className="flex gap-2">
        <button onClick={onSignup} className="p-4 py-2 bg-blue-500 rounded-3xl">
          {buttonDisabled ? "No signup" : "Signup"}
        </button>
        <Link
          className="border border-grey-200 p-2 px-4 rounded-3xl"
          href="/login"
        >
          Login
        </Link>
      </div>
    </div>
  );
};

export default signupPage;
