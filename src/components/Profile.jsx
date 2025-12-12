import React from "react";
import { useParams, useNavigate } from "react-router";
import users from "../data";

export default function Profile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = users.find((u) => u.id === id);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-linear-to-b from-black via-gray-900 to-gray-950">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-white">
            Profile not found
          </h2>
          <button
            onClick={() => navigate("/")}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-400 text-black font-medium shadow-sm hover:bg-emerald-300 transition"
          >
            ← Back to list
          </button>
        </div>
      </div>
    );
  }

  const {
    name,
    avatar,
    occupation,
    location,
    joined,
    brief,
    skills = [],
    dailyRoutine = [],
    email,
    followers,
    details,
  } = user;

  return (
    <div className="min-h-screen p-6 bg-linear-to-b from-black via-gray-900 to-gray-950">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-md bg-gray-800/60 text-gray-300 hover:bg-gray-800 transition"
        >
          ← Back
        </button>

        <article
          className="
            relative overflow-hidden
            rounded-2xl border border-gray-800/60
            bg-linear-to-br from-white/3 via-white/5 to-white/2
            backdrop-blur-sm
            shadow-2xl
            p-6
            transition-transform transform hover:-translate-y-1
          "
        >
          <div className="absolute -top-6 left-0 w-full h-12 bg-linear-to-r from-emerald-400/20 via-transparent to-transparent pointer-events-none" />

          <div className="md:flex md:items-start md:gap-6">
            <div className="shrink-0 w-full md:w-40">
              <img
                src={avatar}
                alt={name}
                className="w-36 h-36 rounded-full ring-4 ring-emerald-400 object-cover mx-auto md:mx-0 shadow-xl"
              />

              <div className="mt-4 md:mt-6 text-center md:text-left">
                <h1 className="text-2xl font-bold text-white">{name}</h1>
                <p className="text-sm text-gray-300 mt-1">{occupation}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {location?.city}, {location?.country}
                </p>

                <div className="mt-3 inline-flex items-center gap-3">
                  <div className="flex items-center gap-2 px-3 py-1 bg-gray-800/50 rounded-md">
                    <svg
                      className="w-4 h-4 text-emerald-300"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden
                    >
                      <path
                        d="M12 12c2.761 0 5-2.239 5-5S14.761 2 12 2 7 4.239 7 7s2.239 5 5 5z"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                      <path
                        d="M4 20c0-2.667 4-4 8-4s8 1.333 8 4"
                        stroke="currentColor"
                        strokeWidth="1.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></path>
                    </svg>
                    <span className="text-sm text-gray-200 font-medium">
                      {followers ?? 0}
                    </span>
                    <span className="text-xs text-gray-400">followers</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 mt-6 md:mt-0">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-gray-300">{brief}</p>
                  {details && <p className="text-gray-300 mt-3">{details}</p>}
                </div>

                <div className="shrink-0 hidden md:block">
                  <div className="text-right">
                    <p className="text-sm text-gray-400">Joined</p>
                    <p className="text-sm text-gray-200 font-medium">
                      {joined}
                    </p>

                    <a
                      href={`mailto:${email}`}
                      className="mt-3 inline-flex items-center gap-2 px-3 py-2 bg-emerald-400 text-black rounded-md font-medium hover:bg-emerald-300 transition"
                    >
                      Email
                      <svg
                        className="w-4 h-4"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden
                      >
                        <path
                          d="M3 8.5v7A2.5 2.5 0 0 0 5.5 18h13A2.5 2.5 0 0 0 21 15.5v-7"
                          stroke="currentColor"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                        <path
                          d="M21 8l-9 6-9-6"
                          stroke="currentColor"
                          strokeWidth="1.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        ></path>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <section className="p-4 bg-gray-900/50 rounded-lg">
                  <h3 className="text-sm font-semibold text-emerald-300">
                    Skills
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {skills.length ? (
                      skills.map((s) => (
                        <span
                          key={s}
                          className="text-xs px-2 py-1 rounded-md bg-gray-800 text-gray-200"
                        >
                          {s}
                        </span>
                      ))
                    ) : (
                      <p className="text-gray-400 text-sm">No skills listed</p>
                    )}
                  </div>
                </section>

                <section className="p-4 bg-gray-900/50 rounded-lg">
                  <h3 className="text-sm font-semibold text-emerald-300">
                    Daily routine
                  </h3>
                  <ul className="mt-3 text-gray-300 space-y-2">
                    {dailyRoutine.length ? (
                      dailyRoutine.map((r, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="text-xs text-gray-400 w-16">
                            {r.time}
                          </span>
                          <span className="text-sm">{r.activity}</span>
                        </li>
                      ))
                    ) : (
                      <li className="text-gray-400 text-sm">
                        No routine listed
                      </li>
                    )}
                  </ul>
                </section>
              </div>
              <div className="mt-6 md:hidden flex gap-3">
                <a
                  href={`mailto:${email}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-emerald-400 text-black font-medium hover:bg-emerald-300 transition"
                >
                  Contact
                </a>
                <button
                  onClick={() => navigate("/")}
                  className="flex-1 px-4 py-2 rounded-md bg-gray-800 text-gray-300 hover:bg-gray-700 transition"
                >
                  Back to list
                </button>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
