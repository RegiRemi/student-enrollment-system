import { model, Schema } from "mongoose";
import { User, UserRole } from "../common/user";

const userSchema = new Schema<User>({
    name: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        enum: Object.values(UserRole),
        required: true,
    },
}, {
    timestamps: true,
});

const UserModel = model<User>("User", userSchema)
export default UserModel;