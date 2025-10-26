const express=require('express');
const { signup, login,verifyToken,addToFavoriteByName, getFavoriteByName, getGameDetails,deleteGameFromFavoriteByName } = require('../controllers/gamesController');
const router=express.Router();
router.post('/api/signup',signup)
router.post('/api/login',login)
router.get('/api/getGameDetails/:title',getGameDetails)
router.post('/api/addToFavoriteByName/:title',verifyToken,addToFavoriteByName)
router.get('/api/getFavoriteByName',verifyToken,getFavoriteByName)
router.delete('/api/deleteGameFromFavoriteByName/:title',verifyToken,deleteGameFromFavoriteByName)
module.exports=router