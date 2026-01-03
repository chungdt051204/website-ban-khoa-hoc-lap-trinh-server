const mongoose = require("mongoose");
const connectDB = () => {
  const uri =
    "mongodb+srv://chung051204_db_user:JCzrz2ujq6FF3gxX@cluster0.antwtji.mongodb.net/ttcn?retryWrites=true&w=majority";
  mongoose
    .connect(uri)
    .then(() => console.log("Đã kết nối Atlas bằng Mongoose thành công!"))
    .catch((err) => console.error("Lỗi kết nối Mongoose:", err));
};
module.exports = connectDB;
