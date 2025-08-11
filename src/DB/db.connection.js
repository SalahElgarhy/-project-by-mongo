import { MongoClient } from 'mongodb';



const client = new MongoClient('mongodb://127.0.0.1:27017');

export const db = client.db('company');


export const connectDB = async () => {
    
    await client.connect()
        .then(() => console.log('mongodb connected'))
        .catch
        (err => console.error('Failed to connect to MongoDB', err));
    
}



