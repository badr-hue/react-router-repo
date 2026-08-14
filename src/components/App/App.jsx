// App.jsx

import { Routes, Route } from 'react-router-dom'; // New import
import {useEffect, useState} from 'react'; // New import
import Dashboard from '../Dashboard/Dashboard'; // New import
import AboutMe from '../AboutMe/AboutMe'; // New import
import AboutUs from '../AboutUs/AboutUs'; // New import
import Reviews from '../Reviews/Reviews'; // New import
import Review from '../Review/Review'; // New import
import Header from '../Header/Header';

import Contact from '../AboutMe/Contact'; // New import
import Hobbies from '../AboutMe/Hobbies'; // New import
import MyStory from '../AboutMe/MyStory'; // New import
import SiteHistory from '../AboutUs/SiteHistory'; // New import
import SiteMission from '../AboutUs/SiteMission'; // New import
import './App.css';

function App() {
  const [reviews, setReviews] = useState([]); // New useState variable

  useEffect(() => {
    // Fetch the review data from the server.
    fetch("https://api.nomoreparties.co/emoji-critic-ens").then((res) => {
      return res.json();
    }).then((data) => {
      // Pass the parsed response body to the setter function.
      setReviews(data);
    })
    .catch(console.error);
  // An empty dependency array means the hook only runs when 
  // component launches.
  }, []);

  return (
    <div className="App">
      <Header />
      {/* Wrap a Route component inside a Routes component
          and specify the path and element attributes as shown. */}
      <Routes>
        <Route path="/" element={<Dashboard />} />

        <Route path="/about-me" element={<AboutMe />} >
          <Route path="my-story" element={<MyStory />} />
          <Route path="hobbies" element={<Hobbies />} />
          <Route path="contact" element={<Contact />} />
        </Route> 

        <Route path="/about-us" element={<AboutUs />} >
          <Route path="site-history" element={<SiteHistory />} />
          <Route path="site-mission" element={<SiteMission />} />
        </Route>
        <Route path="/reviews" element={<Reviews />} />
        <Route
    path="/reviews/:reviewId"
    element={<Review reviews={reviews} />}
  />
      </Routes>
    </div>
  );
}

export default App;