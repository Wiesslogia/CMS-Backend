import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth.route.js';
// import dotenv from 'dotenv';
import artifactRoutes from './routes/artifacts.route.js';
import likeRoutes from './routes/like.route.js';


const app = express();

// dotenv.config();
app.use(cors());
app.use(morgan('dev'));
app.use(express.json({limit: '10mb'}));
app.use(express.urlencoded({extended: true, limit: '10mb'}));   
// app.use()

app.use(cookieParser());
app.get('/', (req, res) => {
    res.status(200).json({      
        success: true,  
        message: 'CMS Backend is running'
    });
});

app.use('/auth', authRoutes);                           
app.use('/artifacts', artifactRoutes);
app.use('/likes', likeRoutes);

export default app;
