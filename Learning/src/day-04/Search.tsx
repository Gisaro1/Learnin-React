import { useState } from "react";

interface User {
  id: number;
  name: string;
  age: number;
}

const users: User[] = [
  { id: 1, name: "Amina Uwimana", age: 26 },
  { id: 2, name: "Mateo Silva", age: 31 },
  { id: 3, name: "Haruto Takahashi", age: 24 },
  { id: 4, name: "Priya Sharma", age: 29 },
  { id: 5, name: "Liam O'Connor", age: 35 },
  { id: 6, name: "Fatima Al-Mansoor", age: 28 },
  { id: 7, name: "Lucas Müller", age: 40 },
  { id: 8, name: "Mei-Ling Chen", age: 22 },
  { id: 9, name: "Santiago Morales", age: 33 },
  { id: 10, name: "Chidinma Okafor", age: 27 },
];

function Search() {
  const [query, setQuery] = useState<string>("");

  const searchTerm = query.trim();
  const numericTerm = Number(searchTerm);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (searchTerm !== "" &&
        !Number.isNaN(numericTerm) &&
        (user.age === numericTerm || user.id === numericTerm))
  );

  return (
    <div className="bg-rose-500 h-screen flex items-center justify-center font-mono text-xl text-fuchsia-200 flex-col gap-4">
      <p>{query}</p>
      <input
        type="text"
        placeholder="Search by name, age, or ID..."
        value={query}
        onChange={(e) => setQuery(e.currentTarget.value)}
        className="px-3 py-1 rounded text-black"
      />
      <ul>
        {filteredUsers.length > 0 ? (
          filteredUsers.map((user) => (
            <li key={user.id}>
              {user.name} — {user.age}
            </li>
          ))
        ) : (
          <li>No users found</li>
        )}
      </ul>
    </div>
  );
}

export default Search;
