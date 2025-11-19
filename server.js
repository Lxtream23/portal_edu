const express = require("express");
const cors = require("cors");

const users = require("./routes/users");
const categories = require("./routes/categories");
const articles = require("./routes/articles");
const courses = require("./routes/courses");
const lessons = require("./routes/lessons");
const quizzes = require("./routes/quizzes");
const questions = require("./routes/questions");
const ads = require("./routes/ads");
const tracking = require("./routes/tracking");

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use("/users", users);
app.use("/categories", categories);
app.use("/articles", articles);
app.use("/courses", courses);
app.use("/lessons", lessons);
app.use("/quizzes", quizzes);
app.use("/questions", questions);
app.use("/ads", ads);
app.use("/tracking", tracking);

app.listen(4000, () => {
  console.log("Server berjalan di http://localhost:4000");
});

app.use("/api/auth", authRoutes);

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
