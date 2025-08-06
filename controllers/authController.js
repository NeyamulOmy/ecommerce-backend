const User = require("../models/User");
const jwt = require("jsonwebtoken");

const generateToken = (id, username)=>{
    return jwt.sign({id, username}, process.env.JWT_SECRET, {expiresIn: '7d'});
}

exports.register = async (req, res) => {
    const {username, password} = req.body;
    try {
        const user = await User.create({username, password});
        res.status(201).json({token: generateToken(user._id, user.username), user});
    } catch (error) {
        res.status(400).json({message: 'User already exists'});
    }
}

exports.login = async (req, res) => {
    const {username, password} = req.body;
    const user = await User.findOne({username});

    if(user && (await user.matchPassword(password))){
        res.json({token: generateToken(user._id, user.username), user})
    }
    else{
        res.status(401).json({message: 'Invalid credentials'});
    }
}