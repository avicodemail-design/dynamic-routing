import { useNavigate } from "react-router";

export default function ProfileCard({ data }) {
  const { id, name, avatar, brief, skills, interests, details } = data;

  const navigate = useNavigate();

  const handleViewProfile = () => {
    navigate(`/profile/${id}`);
  };

  return (
    <div
      className="
        bg-gray-900 
        border border-gray-700 
        rounded-xl 
        p-4 
        shadow-md 
        hover:shadow-xl 
        hover:-translate-y-1 
        transition 
        duration-300 
        flex 
        flex-col 
        gap-4
      "
    >
      <div className="flex items-center gap-4">
        <img
          src={avatar}
          alt={name}
          className="w-20 h-20 rounded-full ring-2 ring-emerald-400 object-cover"
        />
        <div>
          <h2 className="text-xl font-semibold text-white">{name}</h2>
          <p className="text-gray-300 text-sm line-clamp-2">{brief}</p>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-emerald-300">Skills</h3>
        <ul className="flex flex-wrap gap-2 mt-2">
          {skills.map((skill) => (
            <li
              key={skill}
              className="text-xs px-2 py-1 bg-gray-800 rounded-md text-gray-200"
            >
              {skill}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-emerald-300">Interests</h3>
        <ul className="flex flex-wrap gap-2 mt-2">
          {interests.map((interest) => (
            <li
              key={interest}
              className="text-xs px-2 py-1 bg-gray-800 rounded-md text-gray-200"
            >
              {interest}
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-emerald-300">Details</h3>
        <p className="text-gray-300 text-sm mt-1 line-clamp-2">{details}</p>
      </div>

      <button
        onClick={handleViewProfile}
        className="
          mt-3 
          w-full 
          py-2 
          rounded-lg 
          bg-emerald-500 
          text-black 
          font-semibold 
          hover:bg-emerald-400 
          transition
        "
      >
        View Profile
      </button>
    </div>
  );
}
