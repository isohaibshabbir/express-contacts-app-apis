var express = require('express');
var router = express.Router();

var contactList = [
    { name: 'SomeName', number: '123456789', initials: 'AB' },
    { name: 'Another NAme', number: '123456789', initials: 'AB' },
    { name: 'one more', number: '123456789', initials: 'AB' },
    { name: 'an additonal name', number: '123456789', initials: 'AB' },
]
//CRUD  - Create, Read, Update, Delete

/* GET contact listing. */
router.get('/', function (req, res, next) {
    // res.send('respond with a resource');
    res.status(200).json(contactList);
});

router.post('/add', function (req, res, next) {
    const newContact= {name: req.body.name, number: req.body.number, initials: req.body.initials};
    console.log('Adding new contact:', newContact);
    contactList.push(newContact);
    res.status(201).json(contactList);
   
});


module.exports = router;
