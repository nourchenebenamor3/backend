import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Connexion à MongoDB
mongoose.connect(process.env.MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ connected to database"))
.catch(err => console.log(err));

// Schéma et modèle utilisateur
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

const User = mongoose.model("User", userSchema);

// Routes
app.get("/", (req, res) => {
  res.send("Backend fonctionne ✅");
});

app.post("/users", async (req, res) => {
  try {
    const { username, password } = req.body;
    if(!username || !password) return res.status(400).json({ msg: "Champs manquants" });

    const userExist = await User.findOne({ username });
    if(userExist) return res.status(400).json({ msg: "Nom d'utilisateur déjà utilisé" });

    const user = new User({ username, password });
    await user.save();
    res.json({ msg: "Utilisateur créé", user });
  } catch (err) {
    res.status(500).json({ msg: "Erreur serveur", err });
  }
});

app.get("/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: "Erreur serveur", err });
  }
});

app.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    if(!username || !password) return res.status(400).json({ msg: "Champs manquants" });

    const user = await User.findOne({ username, password });
    if(!user) return res.status(400).json({ msg: "Utilisateur ou mot de passe incorrect" });

    res.json({ msg: `Connecté en tant que ${username}` });
  } catch (err) {
    res.status(500).json({ msg: "Erreur serveur", err });
  }
});

// Middleware pour routes non définies
app.use((req, res) => {
  res.status(404).json({ msg: "Route non trouvée" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`server running on http://localhost:${PORT}/`));