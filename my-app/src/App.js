import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/home";
import About from "./pages/about";
import Contact from "./pages/contact";
import NotFoundPage from "./pages/not-found";
function App() {
  return (
    <>
      <header>
        <Link href="/">Home</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/about">About</Link>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contacts" element={<About />} />
          <Route path="/about" element={<Contact />} />
          <Route path="/404" element={<NotFoundPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;


{
  "id": "user_12345",
  "name": "Danylo Batrak",

  "recent_intent": "search_opportunities",

  "skills": ["Python", "Data Analysis"],
  "interests": ["AI", "data science", "internships"],

  "engagement": {
    "views": ["opportunity_102"],
    "clicks": [],
    "applications": []
  },

  "real_time_signals": {
    "latest_category_clicked": null,
    "conversation_keywords": ["python", "internship", "data analysis"]
  },

  "recommendation_history": {
    "previous_recommendations": [
      "opportunity_204",
      "opportunity_310",
      "opportunity_311"
    ],
    "last_updated": "2025-01-14T16:05:40Z"
  }
}

The user clicks a job with the category “Cybersecurity.”

