const express = require('express');
const router = express.Router();
const pool = require('../dataBase/db');
const informationCtr = require('../controllers/information');
const multer = require('multer');
const { memoryStorage } = require('multer');
const storage = multer.diskStorage({
    destination: (request, file, callback)=>{
        callback(null, 'uploads/')
    },
    filename: (request, file, callback)=>{
        callback(null,  file.originalname)
    }
});
const upload = multer({storage: storage});

router.get('/', (request, response)=>{
    response.send("everything ok");
});

router.get('/news', informationCtr.get_item);

router.get('/news/:amount', informationCtr.get_items);

// router.post('/news', upload.single('image'), (request, response)=>{
//     const table = request.url.slice(1, request.url.length);
//     console.log(request.body);
//     pool.query(`insert into ${table} (image, headline, paragraph) values ('${request.body.image}', '${request.body.headline}', 'request.body.paragraph')`, 
//     (error, result)=>{
//         if(error){
//             response.sendStatus(404);
//         }else{
//             response.sendStatus(200);
//         }
//         response.json(result.rows)
//     })
//     response.send("done it")
// });

router.get('/multimedia', informationCtr.get_item);

router.get('/multimedia/:amount', informationCtr.get_items);

router.get('/info_reports', informationCtr.get_item);

router.get('/info_reports/:amount', informationCtr.get_items);

router.get('/info_other_publications', informationCtr.get_item);

router.get('/info_other_publications/:amount', informationCtr.get_items);

router.get('/info_memories', informationCtr.get_item);

router.get('/info_memories/:amount', informationCtr.get_items);

router.get('/info_real_stories', informationCtr.get_item);

router.get('/info_real_stories/:amount', informationCtr.get_items);

router.get('/info', informationCtr.get_mixed_items);

//backend > , migrations: database stuff, modules, repositories
module.exports = router;