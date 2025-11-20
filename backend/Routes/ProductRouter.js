const ensureAuthentication = require('../Middlewares/Auth');

const router = require('express').Router();


router.get('/', ensureAuthentication, (req, res) => {
    console.log(req.user)
    res.status(200).json([
        {
            name: "IPhone",
            price: 4400000
        },
        {
            name: "wPhone",
            price: 520000
        }, {
            name: "jPhone",
            price: 510000
        },
    ])
});

module.exports = router;