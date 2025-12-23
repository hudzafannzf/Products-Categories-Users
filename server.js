import express from 'express';
import dotenv from 'dotenv';

//User Controller
import { 
    getUsers,
    insertUser, 
    showById,
    updateUser,
    deleteUser
} from './controllers/userController.js';

//Product Controller
import {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
} from "./controllers/productController.js";

//category Controller
import {
    getCategories,
    getCategoriesById,
    createCategory,
    updateCategory,
    deleteCategory
} from "./controllers/categoryController.js";

//jalankan konfigurasinya
dotenv.config();

//konfugrasi express
const app = express();
app.use(express.json());

//User routes
app.get("/users", getUsers);
app.post("/users", insertUser);
app.get("/users/:id", showById);
app.put("/users/:id", updateUser);
app.delete("/users/:id", deleteUser);
//Product routes
app.get("/products", getProducts);
app.get("/products/:id", getProductById);
app.post("/products", createProduct);
app.put("/products/:id", updateProduct);
app.delete("/products/:id", deleteProduct);
//Category routes
app.get("/categories", getCategories);
app.get("/categories/:id", getCategoriesById);
app.post("/categories", createCategory);
app.put("/categories/:id", updateCategory);
app.delete("/categories/:id", deleteCategory);


//jalankan server
app.listen(process.env.PORT, () => {
    console.log(`Server berjalan di http://localhost:${process.env.PORT}`);
});