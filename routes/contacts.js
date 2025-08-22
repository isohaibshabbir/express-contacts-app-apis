var express = require('express');
var router = express.Router();
const Contact = require('../models/contacts');

var contactList = [
    { name: 'SomeName', number: '123456789', initials: 'AB' },
    { name: 'Another NAme', number: '123456789', initials: 'AB' },
    { name: 'one more', number: '123456789', initials: 'AB' },
    { name: 'an additonal name', number: '123456789', initials: 'AB' },
]
//CRUD  - Create, Read, Update, Delete

/* GET contact listing. */
router.get('/', async function (req, res, next) {
    // res.send('respond with a resource');
    const updatedContacts = await Contact.find();

    res.status(200).json(updatedContacts);
});

router.post('/add', async function (req, res, next) {
    // const newContact = { name: req.body.name, number: req.body.number, initials: req.body.initials };
    try {
        const dbContact = new Contact({
            name: req.body.name,
            number: req.body.number,
            initials: req.body.initials
        });
        // Save to the database
        await dbContact.save();
        // console.log('Adding new contact:', newContact);
        // contactList.push(newContact);
        const updatedContacts = await Contact.find();

        res.status(201).json(updatedContacts);
    } catch (error) {
        console.error('Error adding contact:', error);
        res.status(500).json({ message: 'Error adding contact' });
    }
});


module.exports = router;
