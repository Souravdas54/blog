const mongoose = require('mongoose')

const DbConnection = async () => {

    try {
        await mongoose.connect(process.env.MONGODB_CONNECT_URL)

        console.log('MongoDb Connection successfully ✔');

    } catch (error) {
        console.log('Internet connection faild , please check your internet connection');
        console.error('Error details:', error.message);
        // process.exit(1);

    }
}

module.exports = DbConnection