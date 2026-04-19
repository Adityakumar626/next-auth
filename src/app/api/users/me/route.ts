import { getDataFromToken } from "@/helpers/getDataFromToken";

import { NextResponse, NextRequest } from "next/server";
import User from "@/models/userModel";
import dbconnect from "@/dbConfig/dbConfig";

dbconnect();

export const GET = async (request: NextRequest) => {
  try {
    const userId = await getDataFromToken(request);
    const user = await User.findOne({ _id: userId }).select("-password");
    return NextResponse.json({
      message: "User Found",
      data: user,
    }); // this rerturn is res.data defined in profile page
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
};
