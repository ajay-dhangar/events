// import React from 'react';
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import EventsLayout from "./pages/events/EventsLayout";
import EventsHome from "./pages/events/EventsHome";
import UpcomingEvents from "./pages/events/UpcomingEvents";
import PastEvents from "./pages/events/PastEvents";
import OpenSourcePrograms from "./pages/events/OpenSourcePrograms";
import ProgramDetails from "./pages/events/ProgramDetails";
import EventDetails from "./pages/events/EventDetails";
import EventGallery from "./pages/events/EventGallery";
import HostEvent from "./pages/events/HostEvent";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/events" element={<EventsLayout />}>
          <Route index element={<EventsHome />} />
          <Route path="upcoming" element={<UpcomingEvents />} />
          <Route path="past" element={<PastEvents />} />
          <Route path="open-source" element={<OpenSourcePrograms />} />
          <Route path="open-source/:programSlug" element={<ProgramDetails />} />
          <Route path=":eventSlug" element={<EventDetails />} />
          <Route path="gallery" element={<EventGallery />} />
          <Route path="host" element={<HostEvent />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
