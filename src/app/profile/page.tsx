"use client";
import React, { useState } from "react";
import axios from "axios";
import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

const profilePage = () => {
  const router = useRouter();
  const [data, setData] = useState("nothing");
  const logout = async () => {
    try {
      await axios.get("/api/users/logout");
      toast.success("Logout Successful ");
      router.push("/login");
    } catch (error: any) {
      console.log(error.message);
      toast.error(error.message);
    }
  };

  const getUserDetails = async () => {
    const res = await axios.get("/api/users/me");
    console.log(res.data);
    setData(res.data.data.username);
  };

  return (
    <div className="bg-black gap-2 text-white min-h-screen flex flex-col justify-center items-center ">
      <h1>Profile</h1>
      <h2 className="text-green-900 p-4 bg-amber-100 rounded-2xl">
        {data === "nothing" ? (
          "Nothing"
        ) : (
          <Link href={`/profile/${data}`}>{data}</Link>
        )}
      </h2>
      <hr />
      <div className="flex gap-2">
        <button
          onClick={logout}
          className="p-2 border border-white rounded-3xl"
        >
          Logout
        </button>
        <button
          onClick={getUserDetails}
          className="p-2 border font-bold border-white bg-green-800 rounded-3xl"
        >
          Get Details
        </button>
      </div>
    </div>
  );
};

export default profilePage;
