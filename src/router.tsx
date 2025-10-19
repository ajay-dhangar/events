import { createBrowserRouter } from 'react-router-dom';
import EventsLayout from './pages/events/EventsLayout';
import EventsHome from './pages/events/EventsHome';
import UpcomingEvents from './pages/events/UpcomingEvents';
import PastEvents from './pages/events/PastEvents';
import OpenSourcePrograms from './pages/events/OpenSourcePrograms';
import ProgramDetails from './pages/events/ProgramDetails';
import EventDetails from './pages/events/EventDetails';
import EventGallery from './pages/events/EventGallery';
import HostEvent from './pages/events/HostEvent';

export const router = createBrowserRouter([
  {
    path: '/events',
    element: <EventsLayout />,
    children: [
      {
        index: true,
        element: <EventsHome />
      },
      {
        path: 'upcoming',
        element: <UpcomingEvents />
      },
      {
        path: 'past',
        element: <PastEvents />
      },
      {
        path: 'open-source',
        element: <OpenSourcePrograms />
      },
      {
        path: 'open-source/:programSlug',
        element: <ProgramDetails />
      },
      {
        path: ':eventSlug',
        element: <EventDetails />
      },
      {
        path: 'gallery',
        element: <EventGallery />
      },
      {
        path: 'host',
        element: <HostEvent />
      }
    ]
  }
]);
