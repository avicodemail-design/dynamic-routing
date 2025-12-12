import "./App.css";
import ProfileCard from "./components/ProfileCard";
import users from "./data";

function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">
          Found <span className="text-emerald-400">{users.length}</span> users!
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <ProfileCard key={user.id} data={user} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
