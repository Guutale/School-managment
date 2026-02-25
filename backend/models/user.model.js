import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// 1) Schema = qaabka data-ga user-ka DB ku geli doono
const userSchema = new mongoose.Schema(
  {
    // User name
    name: { type: String, required: true, trim: true },

    // Email: unique = lama ogola 2 user email isku mid ah
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },

    // Password: select:false = marka user la soo fetch gareeyo password lama soo celinayo
    password: { type: String, required: true, select: false },

    // Role: admin or teacher
    role: { type: String, enum: ["admin", "teacher"], default: "admin" },
  },
  { timestamps: true }
);

// 2) pre("save") = ka hor inta user la save gareyn DB
// Halkan waxaan ku HASH gareyneynaa password-ka
userSchema.pre("save", async function () {
  // haddii password aan la bedelin, ha re-hash gareyn
  if (!this.isModified("password")) return;

  // Salt = random string si hash-ka u adkaado
  const salt = await bcrypt.genSalt(10);

  // Hash password
  this.password = await bcrypt.hash(this.password, salt);
});

// 3) Method: comparePassword = login-ka ayuu caawiyaa
// Waxay isbarbar dhigtaa password-ka user qoray iyo hash-ka DB ku jira
userSchema.methods.comparePassword = function (plainPassword) {
  return bcrypt.compare(plainPassword, this.password);
};

// 4) Model = mongoose model oo la yiraahdo "User"
const User = mongoose.model("User", userSchema);

// 5) Export default si aad u import gareyso meel kasta
export default User;