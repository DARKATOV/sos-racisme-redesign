const express = require('express');
const router = express.Router();
const pool = require('../dataBase/db');
const campaingsCtr = require('../controllers/campaigns');
const { route } = require('./information');

// router.get('/', (request, response)=>{
//     response.send("working");
// });

router.get('/child_migration_articles', campaingsCtr.get_item);

router.get('/child_migration_articles/:amount', campaingsCtr.get_items);

router.get('/child_migration_news', campaingsCtr.get_item );

router.get('/child_migration_news/:amount', campaingsCtr.get_items );

router.get('/racial_profiling_news', campaingsCtr.get_item);

router.get('/racial_profiling_news/:amount', campaingsCtr.get_items);

router.get('/racial_profiling_stories', campaingsCtr.get_item);

router.get('/racial_profiling_stories/:amount', campaingsCtr.get_items);

router.get('/racial_hatred_news', campaingsCtr.get_item);

router.get('/racial_hatred_news/:amount', campaingsCtr.get_items);

router.get('/racial_hatred_stories', campaingsCtr.get_item);

router.get('/racial_hatred_stories/:amount', campaingsCtr.get_items);

router.get('/this_is_racism_actions', campaingsCtr.get_item);

router.get('/this_is_racism_actions/:amount', campaingsCtr.get_items);

router.get('/this_is_racism_reflexions', campaingsCtr.get_item);

router.get('/this_is_racism_reflexions/:amount', campaingsCtr.get_items);

router.get('/this_is_racism_videos', campaingsCtr.get_item);

router.get('/this_is_racism_videos/:amount', campaingsCtr.get_items);

router.get('/training_courses', campaingsCtr.get_item);

router.get('/training_courses/:amount', campaingsCtr.get_items);

router.get('/schedule_activities', campaingsCtr.get_item);

router.get('/schedule_activities/:amount', campaingsCtr.get_items);


module.exports = router;