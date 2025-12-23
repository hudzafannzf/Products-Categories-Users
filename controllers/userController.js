//akan digunakan untuk controller data user
// seperti select data,insert data, update data dan delete data

import db from '../config/db.js';

//1. fungsi untuk menampilkan semua data 
//sql : SELECT * FROM users
export const getUsers = (req, res) => {
    db.query('SELECT * FROM users', (err, results) => {
        //jika ada error
        if (err) {
            res.status(500).json({ message: err });
        }

        //jika sukses
        res.json(results);
    });             
};

//2. insert data
//sql : INSERT INTO users (name, email, password) values (?,?,?)
export const insertUser = (req, res) => {
 
    const {name, email} = req.body;

    db.query('INSERT INTO users (name, email) values (?,?)',
    [name, email],
    (err, results) => {
        //jika ada error
        if (err) return res.status(500).json({ message: err });

        //jika berhasil
        res.json({ message: 'Data berhasil ditambahkan' });
    }
 );
};

//3. menampilkan data by id
// sql? SELECT * FROM users WHERE id=?
export const showById = (req, res) => {
    const {id} = req.params;

    db.query('SELECT * FROM users WHERE id=?', [id], (err, results) => {
        //jika ada error
        if (err) return res.status(500).json({ message: err });

        //jika data tidak ditemukan
        if (results.length === 0) {
            return res.status(404).json({ message: 'Data tidak ditemukan' });
        }

        res.json(results[0]);
    });

};
//4. update data
//sql : UPDATE users SET name=?, email=? WHERE id=?
export const updateUser = (req, res) => {
    const {id} = req.params;
    const {name, email} = req.body;

    db.query('UPDATE users SET name=?, email=? WHERE id=?',
    [name, email, id],
    (err, results) => {
        //jika ada error
        if (err) return res.status(500).json({ message: err });
        //jika berhasil
        res.json({ message: 'Data berhasil diupdate' });
        }
    );    
};

//5. delete data
//sql : DELETE FROM users WHERE id=?
export const deleteUser = (req, res) => {
    const {id} = req.params;

    db.query('DELETE FROM users WHERE id=?', 
        [id], (err, results) => {
            //jika ada error
            if (err) return res.status(500).json({ message: err });

            res.json({ message: 'Data berhasil dihapus' });
        });    
};