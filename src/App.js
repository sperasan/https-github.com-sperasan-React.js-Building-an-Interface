import { useState, useEffect, useCallback } from "react";
import { BiArchive } from "react-icons/bi";
import Search from "./components/Search";
import AddAppointment from "./components/AddAppointment";
import AppointmentInfo from "./components/AppointmentInfo";

function App() {
  let [appointments, setAppointments] = useState([]);
  let [query, setQuery] = useState("");
  let [sortBy, setSortBy] = useState("petName");
  let [orderBy, setOrderBy] = useState("asc");

  const fetchData = useCallback(() => {
    fetch("./data.json")
      .then((response) => response.json())
      .then((data) => setAppointments(data));
  }, []);

  const filteredList = appointments
    .filter((item) => {
      return (
        item.petName.toLowerCase().includes(query.toLowerCase()) ||
        item.ownerName.toLowerCase().includes(query.toLowerCase()) ||
        item.aptNotes.toLowerCase().includes(query.toLowerCase())
      );
    })
    .sort((a, b) => {
      let order = orderBy === "asc" ? 1 : -1;
      return a[sortBy].toLowerCase() < b[sortBy].toLowerCase()
        ? -1 * order
        : 1 * order;
    });

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <div className="App container mx-auto mt-3 font-thin">
      <h1 className="text-5xl mb-3">
        <BiArchive className="inline-block text-red-400 align-top" />
        Your Appointments
      </h1>
      <AddAppointment
        onSetAppointmentInfo={(myAppointment) => {
          setAppointments([...appointments, myAppointment]);
        }}
        lastId={appointments.reduce((max, item) => {
          return Number(item.id) > max ? Number(item.id) : max;
        }, 0)}
      />
      <Search
        query={query}
        orderBy={orderBy}
        sortBy={sortBy}
        onSortBy={(sortingby) => {
          setSortBy(sortingby);
        }}
        onOrderBy={(orderingby) => {
          setOrderBy(orderingby);
        }}
        onQueryChange={(newQuery) => {
          setQuery(newQuery);
        }}
      />
      <ul className="divide-y divivde-gray-200">
        {filteredList.map((appointment) => (
          <AppointmentInfo
            key={appointment.id}
            appointment={appointment}
            onDeleteAppointment={(appointmentId) => {
              setAppointments(
                appointments.filter((app) => {
                  return app.id !== appointmentId;
                }),
              );
            }}
          />
        ))}
      </ul>
    </div>
  );
}

export default App;
