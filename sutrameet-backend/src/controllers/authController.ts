import bcrypt from "bcryptjs";
import User from "../models/User";

export const register = async (req: any, res: any) => {
  try {
    const { name, email, password, role } = req.body;

    console.log("REGISTER DATA:", req.body);

    // check existing user
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ msg: "User already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });

    res.status(201).json({
      msg: "User registered successfully",
      user,
    });

  } catch (err) {
    console.error("REGISTER ERROR:", err);
    res.status(500).json({ msg: "Server error", error: err });
  }
};