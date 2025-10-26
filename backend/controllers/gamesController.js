const User = require("../model/usersModel");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const secretKey = "your_secret_key";

// ============ SIGNUP ============
const signup = async (req, res) => {
  const { name, pass, isAdmin } = req.body;
  const existName = await User.findOne({ name });
  if (existName) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(pass, 10);

  const newUser = new User({ name, pass: hashedPassword, isAdmin });
  await newUser.save();

  const token = jwt.sign({ id: newUser._id, name, isAdmin }, secretKey, {
    expiresIn: "7d",
  });

  res.status(200).json({ user: newUser, token });
};

// ============ LOGIN ============
const login = async (req, res) => {
  const { name, pass } = req.body;
  const exist = await User.findOne({ name });
  if (!exist) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(pass, exist.pass);
  if (!isMatch) {
    return res.status(401).json({ message: "Invalid password" });
  }

  const token = jwt.sign(
    { id: exist._id, name: exist.name, isAdmin: exist.isAdmin },
    secretKey,
    { expiresIn: "7d" }
  );

  res.status(200).json({ user: exist, token });
};

// ============ GET GAME DETAILS ============
const getGameDetails = async (req, res) => {
  const { title } = req.params;

  const response = await fetch("http://localhost:8000/games");
  const games = await response.json();

  const existFilm = games.find((elem) => elem.title === title);
  if (!existFilm) {
    return res.status(404).json({ message: "Film not found" });
  }

  res.status(200).json(existFilm);
};

// ============ Middleware للتحقق من التوكن ============
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  const token = authHeader.split(" ")[1];
  if (token === "visitor") {
    req.user = null;
    return next();
  }

  try {
    const decoded = jwt.verify(token, secretKey);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// ============ ADD TO FAVORITE ============
const addToFavoriteByName = async (req, res) => {
  const { title } = req.params;
  const decoded = req.user;

  if (!decoded) return res.status(401).json({ message: "Unauthorized" });

  const userId = decoded.id;
  const existName = await User.findById(userId);
  if (!existName) {
    return res.status(404).json({ message: "User not found" });
  }

  const response = await fetch(`http://localhost:8000/games`);
  const films = await response.json();
  const existFilm = films.find((elem) => elem.title === title);

  if (!existFilm) {
    return res.status(404).json({ message: "Film not found" });
  }

  const alreadyAdded = existName.favorite.some((f) => f.title === existFilm.title);
  if (alreadyAdded) {
    return res.status(400).json({ message: "Film already in favorites" });
  }

  existName.favorite.push(existFilm);
  await existName.save();

  res.status(200).json(existName.favorite);
};
// ============ GET FAVORITE ============
const getFavoriteByName = async (req, res) => {
  const decoded = req.user;
  if (!decoded) {
    return res.status(200).json([]); // زائر ما عنده مفضلة
  }

  const userId = decoded.id;
  const existName = await User.findById(userId);
  if (!existName) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(existName.favorite);
};

// ============ DELETE FROM FAVORITE ============
const deleteGameFromFavoriteByName = async (req, res) => {
  const { title } = req.params;
  const decoded = req.user;

  if (!decoded) return res.status(401).json({ message: "Unauthorized" });

  const userId = decoded.id;
  const existName = await User.findById(userId);
  if (!existName) {
    return res.status(404).json({ message: "User not found" });
  }

  existName.favorite = existName.favorite.filter(
    (elem) => elem.title !== title
  );
  await existName.save();

  res.status(200).json(existName.favorite);
};

module.exports = {
  signup,
  login,
  addToFavoriteByName,
  getFavoriteByName,
  getGameDetails,
  deleteGameFromFavoriteByName,
  verifyToken,
};
