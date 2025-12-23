import db from "../config/db.js";

export const getProducts = (req, res) => {
    db.query("SELECT * FROM products", (err, result) => {
        //jika error
        if (err) return res.status(500).json({message:err});
        //jika berhasil
        res.json(result);
    });
};

export const getProductById = (req, res) => {
    const { id } = req.params;
    db.query(
        "SELECT * FROM products WHERE id = ?",
        [id],(err, result) => {
            //jika error
            if (err) return res.status(500).json({message: err});
            //jika data tidak ditemukan
            if (result.length === 0)
                return res.status(404).json({ message: "Produk tidak ditemukan" });
            //jika berhasil
            res.json(result[0] || {});
        }
    );
};

export const createProduct = (req, res) => {
    const { category_id, name, price } = req.body;
    db.query(
        "INSERT INTO products (category_id, name, price) VALUES (?, ?, ?)",
        [category_id, name, price],
        (err, result) => {
            //jika error
            if (err) return res.status(500).json(err);
            //jika berhasil
            res.json({ id: result.insertId, category_id, name, price});
        }
    );
};

// update produk

export const updateProduct = (req, res) => {
    const { id } = req.params;
    const { name, price } = req.body;
    db.query(
        "UPDATE products SET name = ?, price = ? WHERE id = ?",
        [name, price, id],
        (err) => {
            if (err) return res.status(500).json({message: err});
            res.json({ message: "produk telah diupdate" });
        }
    );
};

export const deleteProduct = (req, res) => {
    const { id } = req.params;
    db.query(
        "DELETE FROM products WHERE id = ?",
        [id],
        (err) => {
            if (err) return res.status(500).json({message: err});
            res.json({ message: "produk telah dihapus" });
        }
    );
};