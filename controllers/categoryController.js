import db from "../config/db.js";

//1. menampilkan semua kategori
export const getCategories = (req, res) => {
    db.query("SELECT * FROM categories", (err, result) => {
        if (err) res.status(500).json({ message: err });
        //jika berhasil
        res.json(result);
    });
};

export const getCategoriesById = (req, res) => {
    const { id } = req.params;
    db.query(
        "SELECT * FROM categories WHERE id = ?",
        [id],(err, result) => {
            //jika error
            if (err) return res.status(500).json({ message: err });
            //jika data tidak ditemukan
            if (result.length === 0)
                return res.status(404).json({ message: "Kategori tidak ditemukan" });
            //jika berhasil
            res.json(result[0] || {});
        }
    );
};

export const createCategory = (req, res) => {
    const { name } = req.body;
    db.query(
        "INSERT INTO categories (name) VALUES (?)",
        [name],
        (err, result) => {
            //jika error
            if (err) return res.status(500).json({ message: err });
            // jika berhasil
            res.json({ id: result.insertId, name});
        }
    );
};

export const updateCategory = (req, res) => {
    const {id} = req.params;
    const { name } = req.body;
    db.query(
        "UPDATE categories SET name = ? WHERE id = ?",
        [name, id],
        (err) => {
            if (err) return res.status(500).json({ message: err });
            res.json({ message: "kategori berhasil diupdate" });
        }
    );
};

export const deleteCategory = (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM categories WHERE id = ?",
        [id],(err) => {
            if (err) return res.status(500).json({ message: err });
            res.json({ message: "kategori berhasil dihapus" });
        });
};