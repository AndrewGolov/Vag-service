const express = require("express");
const router = express.Router({ mergeParams: true });

router.use('/',require('./auth'))
router.use('/account',require('./account'))
router.use('/services',require('./services'))
router.use('/account/manager', require('./manager'))
// router.use('/clients',require('./client'))

module.exports = router;
