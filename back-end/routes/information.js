const { response } = require('express');
const express = require('express');
const { memoryStorage } = require('multer');
const router = express.Router();
const multer = require('multer');
const {Pool} = require('pg');
const pool = new Pool({
    user: process.env.PGUSER,
    host: process.env.PGHOST,
    database: process.env.PGDATABASE,
    password: process.env.PGPASSWORD,
    port: process.env.PGPORT
});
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

router.get('/get_news', (request, response)=>{
    pool.query('select * from noticias order by fecha limit 10', (error, result)=>{
        if(error){
            response.status(500)
        }
        response.json(result.rows);
    });
});

router.get('/get_news/:id', (request, response)=>{
    const id = parseInt(request.params.id);
    if(id && id > 0){
        pool.query(`select * from noticias where noticia_id = ${id}`, (error, result)=>{
            if(error){
                response.status(500);
            }else{
                response.json(result.rows);
            }
        });
    }else{
        response.status(400);
    }
});

router.post('/post_new', upload.single('image'), (request, response)=>{
    pool.query(`insert into noticias (url, headline, paragraph`, (error, result)=>{
        response.json(result.rows)
    })
    response.send("done it")
});

router.get('/get_media', (request, response)=>{
    pool.query('select * from multimedia order by fecha limit 6', (error, result)=>{
        if(error){
            response.status(500)
        }
        response.json(result.rows);
    });
});

router.get('/get_media/:id', (request, response)=>{
    const id = parseInt(request.params.id);
    if(id && id > 0){
        pool.query(`select * from multimedia where media_id = ${id}`, (error, result)=>{
            if(error){
                response.status(500);
            }else{
                response.json(result.rows);
            }
        });
    }else{
        response.status(400);
    }
});


router.get('/get_publications', async (request, response)=>{
    const tables = ['info_informes', 'info_otras_publicaciones', 'info_memorias', 'info_relatos_reales'];
    const publications = [];
    for(let i = 0; i < tables.length; i++){
        let data =  (await pool.query(`select * from ${tables[i]} order by fecha desc limit 3`)).rows;
       if(!(data)){
           response.sendStatus(500);
       }
       publications.push(data) 
    }
    response.json(publications);
    // await tables.reduce(  async(table, i)=>{
    //     let data =  (await pool.query(`select * from ${table} order by fecha desc limit 3`)).rows;
    //      console.log(i, "   ", data)
    //     if(!(data)){
    //         response.sendStatus(500);
    //     }
    //     publications.push(data)
    // }, undefined);
    // response.json(publications);
});

router.get('/get_reports', (request, response)=>{
    pool.query('select * from info_informes order by fecha desc limit 10', (error, result)=>{
        if(error){
            response.sendStatus(500);
        }else{
            response.json(result.rows);
        }
    });
});

router.get('/get_reports/:id', (request, response)=>{
    const id = parseInt(request.params.id);
    if(id && id > 0){
        pool.query(`select * from info_informes where report_id = ${id}`, (error, result)=>{
            if(error){
                response.status(500);
            }else{
                if(result.rows){
                    response.json(result.rows);
                }else{
                    response.status(404);
                }
            }
        });
    }else{
        response.status(400);
    }
});

router.get('/get_other_publications', (request, response)=>{
    pool.query('select * from info_otras_publicaciones order by fecha desc limit 10', (error, result)=>{
        if(error){
            response.sendStatus(500);
        }else{
            response.json(result.rows);
        }
    });
});

router.get('/get_other_publications/:id', (request, response)=>{
    const id = parseInt(request.params.id);
    if(id && id > 0){
        pool.query(`select * from info_otras_publicaciones where other_publications_id = ${id}`, (error, result)=>{
            if(error){
                response.status(500);
            }else{
                if(result.rows){
                    response.json(result.rows);
                }else{
                    response.status(404);
                }
            }
        });
    }else{
        response.status(400);
    }
});

router.get('/get_memories', (request, response)=>{
    pool.query('select * from info_memorias order by fecha desc limit 10', (error, result)=>{
        if(error){
            response.sendStatus(500);
        }else{
            response.json(result.rows);
        }
    });
});

router.get('/get_memories/:id', (request, response)=>{
    const id = parseInt(request.params.id);
    if(id && id > 0){
        pool.query(`select * from info_memorias where memory_id = ${id}`, (error, result)=>{
            if(error){
                response.status(500);
            }else{
                if(result.rows){
                    response.json(result.rows);
                }else{
                    response.status(404);
                }
            }
        });
    }else{
        response.status(400);
    }
});

router.get('/get_real_stories', (request, response)=>{
    pool.query('select * from info_relatos_reales irr order by fecha desc limit 10', (error, result)=>{
        if(error){
            response.sendStatus(500);
        }else{
            response.json(result.rows);
        }
    });
});

router.get('/get_real_stories/:id', (request, response)=>{
    const id = parseInt(request.params.id);
    if(id && id > 0){
        pool.query(`select * from  info_relatos_reales irr where real_story_id = ${id}`, (error, result)=>{
            if(error){
                response.status(500);
            }else{
                if(result.rows){
                    response.json(result.rows);
                }else{
                    response.status(404);
                }
            }
        });
    }else{
        response.status(400);
    }
});

//cambiar order desc, cambiar if rows vacia, cambiar a sendstatus no status, revisar que el send no quede fuera del else

//backend > controlers, migrations: database stuff, modules, repositories
module.exports = router;