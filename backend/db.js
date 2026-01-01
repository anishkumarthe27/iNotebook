const mongoose = require('mongoose');
const mongoURI = 'mongodb://localhost:27017/?directConnection=true';

// Connect using async/await. mongoose.connect() no longer accepts a callback.
const connectToMongo = async () => {
        try {
                await mongoose.connect(mongoURI);
                console.log('Connected to MongoDB successfully by anish');
        } catch (err) {
                console.error('Failed to connect to MongoDB', err);
                // Exit with failure so the process doesn't continue in a bad state.
                process.exit(1);
        }
};

module.exports = connectToMongo;