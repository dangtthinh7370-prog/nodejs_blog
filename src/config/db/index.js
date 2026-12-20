const mongoose = require('mongoose');

async function connect() {
    try {
        await mongoose.connect('mongodb://127.0.0.1/education_dev');
        console.log('Connected successfully!');
    } catch (error) {
        console.log('Failed');
    }

    // mongoose.connect('mongodb://127.0.0.1:27017/education_dev')
    //     .then(() => console.log('Connected!'))
    //     .catch(() => console.log('Failed!'));
}

module.exports = { connect };
