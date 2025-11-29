import { connectToDatabase } from "../../../../dbConfig/dbConfig";
import User from "../../../../models/userModel";
import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"; 

connectToDatabase();
export async function POST(request: NextRequest) {
  try {
    const reqbody=await request.json(); //to get values from request body
    const { email, password } = reqbody;
    // Find user by email
    const user = await User.findOne({ email });
    if (!user) {
        return NextResponse.json(
        { message: "Invalid email" },
        { status: 401 }
      );

    } 
    // Compare password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json(
        { message: "Invalid password" },
        { status: 401 }
      );
    } 
    //create token data
    const tokendata = {
        id: user._id,
        email: user.email,
        name: user.name,
    }
    //create token
    const token=await jwt.sign(tokendata,process.env.JWT_SECRET!,{expiresIn:'1h'});
    // to save data in users cookie
    const response = NextResponse.json(
        {
            message: "Login successful",
            success: true,
        })
    response.cookies.set("token",token,{
        httpOnly:true,
       
    });
    return response;
  }catch (error: any) {
    return NextResponse.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  } 
}