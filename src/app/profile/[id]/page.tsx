import React from "react";

const UserProfilePage = async ({ params }: any) => {
  const { id } = await params;
  return (
    <div className="bg-black flex flex-col text-white justify-center items-center min-h-screen">
      <h1>Profile</h1>
      <hr />
      <p>
        Profile username : <span className="text-green-600">{id}</span>
      </p>
    </div>
  );
};

export default UserProfilePage;
