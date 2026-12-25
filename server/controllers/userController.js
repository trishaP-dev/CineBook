import { clerkClient } from "@clerk/express";
import Booking from "../models/Booking.js";
import Movie from "../models/Movie.js";


// API controller fn to get user bookings
export const getUserBookings = async (req, res) => {
    try {
        const user = req.auth().userId;
        const bookings = await Booking.find({ user }).populate({
            path: 'show',
            populate: {
                path: 'movie'
            }
        }).sort({ createdAt: -1 })
        res.json({ success: true, bookings })
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// API controller fn to update favorite movie in clerk user metadata
export const updateFavorite = async (req, res) => {
  try {
    const { movieId } = req.body;
    const userId = req.auth().userId;

    // Get the existing user data
    const user = await clerkClient.users.getUser(userId);
   
    if(!user.privateMetadata.favorites){
        user.privateMetadata.favorites =[]
    }

    if(!user.privateMetadata.favorites.includes(movieId)){
        user.privateMetadata.favorites.push(movieId)
    }else{
        user.privateMetadata.favorites = user.privateMetadata.favorites.filter(item => item !== movieId)
    }

    await clerkClient.users.updateUserMetadata(userId, {privateMetadata: user.privateMetadata})

    res.json({success: true, message: 'Favorite added successfully '})
    
  } catch (error) {
        console.error('Error in addFavorite:', error);
        res.status(500).json({
        success: false,
        message: error.message || 'Server Error',
        });
  }
};


// Get list of favorite movies 
export const getFavorites = async (req, res) => {
    try {
        const userId  = req.auth().userId;
        const user = await clerkClient.users.getUser(userId);
        const favorites = user.privateMetadata.favorites;

        //getting movies from db
        const movies = await Movie.find({_id: {$in : favorites}});
        res.json({success: true, movies});
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}