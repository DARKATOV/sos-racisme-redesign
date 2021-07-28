const { response } = require('express');
const express = require('express');
const router = express.Router();
const multer = require('multer');
import { pool } from '../server';

const storage = multer.diskStorage({
    destination: (request, file, callback)=>{
        callback(null, 'uploads/')
    },
    filename: (request, file, callback)=>{
        callback(null,  file.originalname)
    }
});
const upload = multer({storage: storage});

router.get('/get_last_news', (request, response)=>{
    pool.query('select * from noticias order by fecha limit 10', (error, result)=>{
        response.json(result.rows);
    })
})

router.get('/get_last_news', (request, response)=>{
    pool.query('select * from noticias where ', (error, result)=>{
        response.json(result.rows);
    })
})

router.post('/insertNew', upload.single('image'), (request, response)=>{
    pool.query(`insert into noticias (url, headline, paragraph`, (error, result)=>{
        response.json(result.rows)
    })
    response.send("done it")
});

module.exports = router;