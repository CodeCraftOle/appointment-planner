import React, { useState } from "react";
import { RouterProvider, createBrowserRouter, createRoutesFromElements, Route, Navigate } from "react-router-dom"
import Root, { ROUTES } from "./components/root/Root";
import { AppointmentsPage } from "./containers/appointmentsPage/AppointmentsPage";
import { ContactsPage } from "./containers/contactsPage/ContactsPage";

function App() {
// State for contacts og appointments
 const [contacts, setContacts] = useState([]);
 const [appointments, setAppointments] = useState([]);

 // Callback til at tilføje en ny kontakt
  const addContact = (name, phone, email) => {
    setContacts([...contacts, { name, phone, email }]);
  };

  // Callback til at tilføje en ny aftale
  const addAppointment = (title, contact, date, time) => {
    setAppointments([...appointments, { title, contact, date, time }]);
  };

  const router = createBrowserRouter(createRoutesFromElements(
    <Route path="/" element={ <Root/> }>
      <Route index element={ <Navigate to={ROUTES.CONTACTS} replace/> }/>
      <Route path={ROUTES.CONTACTS} element={ <ContactsPage contacts={contacts} addContact={addContact} /> }/>
      <Route path={ROUTES.APPOINTMENTS} element={ <AppointmentsPage appointments={appointments} addAppointment={addAppointment} /> }/>
    </Route>
  ));
  
  return (
    <RouterProvider router={router}/>
  );
}

export default App;
