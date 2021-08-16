const express = require('express');
const router = express.Router()
const pool = require('../dataBase/db');


router.get('/:keyword', async (request, response)=>{
    const tables = ['news', 'multimedia', 'info_reports', 'info_other_publications', 
    'info_memories', 'info_real_stories', 'child_migration_articles', 'child_migration_news', 
    'racial_profiling_news', 'racial_profiling_stories', 'racial_hatred_news', 'racial_hatred_stories', 
    'this_is_racism_actions', 'this_is_racism_reflexions', 'this_is_racism_videos']
    const resultSearch = []
    for (let i = 0; i < tables.length; i++) {
        let data = (await pool.query(`select * from ${tables[i]} where headline 
        like '%${request.params.keyword}%' or paragraph like '%${request.params.keyword}%'`)).rows
        if(data.length > 0){
            resultSearch.push(data)
        }
    }
    response.json(resultSearch)
})

module.exports = router;