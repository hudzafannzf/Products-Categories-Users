import mysql from 'mysql2';
import dotenv from 'dotenv';

dotenv.config();

//perintah koneksi database
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

//jalankan koneksinya
db.connect((err) => {
    //jika error maka tampilkan pesan errornya
    if (err) {
        console.error('Koneksi database gagal: ' + err.stack);
        return;
    }

    //jika berhasil maka tampilkan pesan sukses
        console.log('Mysql Connected');
});

export default db;