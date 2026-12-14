
import { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import SkillTag from "./SkillTag";
import Stopwatch from "./Stopwatch";
import UserCard from "./UserCard";
import "./App.css";

const products = [
  { id: 1, name: "Mechanical Keyboard", price: 3499, inStock: true },
  { id: 2, name: "Wireless Mouse", price: 1299, inStock: false },
  { id: 3, name: "USB-C Hub", price: 1899, inStock: true },
  { id: 4, name: "Laptop Stand", price: 999, inStock: false },
];

function App() {
  const [skills, setSkills] = useState([
    "HTML",
    "CSS",
    "JavaScript",
  ]);
  const [newSkill, setNewSkill] = useState("");

  function addSkill() {
    const skill = newSkill.trim();

    if (skill === "") return;

    setSkills((prev) => [...prev, skill]);
    setNewSkill("");
  }

  function removeSkill(skillToRemove) {
    setSkills((prev) =>
      prev.filter((skill) => skill !== skillToRemove)
    );
  }

  
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  useEffect(() => {
    document.title = `Clicks: ${count}`;
    console.log("Count effect ran:", count);
  }, [count]);

  
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError("Unable to load users. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="container">
      <h1>React Practice Exercises</h1>

      
      <section>
        <h2>1. Product Catalog</h2>

        <div className="grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              price={product.price}
              inStock={product.inStock}
            />
          ))}
        </div>
      </section>

      
      <section>
        <h2>2. Skill Tag Manager</h2>

        <input
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
          placeholder="Enter a skill"
          onKeyDown={(e) => {
            if (e.key === "Enter") addSkill();
          }}
        />

        <button onClick={addSkill}>Add Skill</button>

        <div className="skills">
          {skills.map((skill, index) => (
            <SkillTag
              key={`${skill}-${index}`}
              skill={skill}
              onRemove={removeSkill}
            />
          ))}
        </div>
      </section>

      
      <section>
        <h2>3. Live Page Title & Greeting</h2>

        <h3>Clicks: {count}</h3>

        <button onClick={() => setCount((prev) => prev + 1)}>
          +1
        </button>

        <button onClick={() => setCount(0)}>Reset</button>

        <div>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />

          <p>
            {name ? `Hello, ${name}!` : "Enter your name above"}
          </p>
        </div>
      </section>

      
      <section>
        <h2>4. Stopwatch</h2>
        <Stopwatch />
      </section>

      
      <section>
        <h2>5. Live User Directory</h2>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users by name"
        />

        {loading ? (
          <p>Loading...</p>
        ) : error ? (
          <p>{error}</p>
        ) : filteredUsers.length === 0 ? (
          <p>No users found</p>
        ) : (
          <div className="grid">
            {filteredUsers.map((user) => (
              <UserCard
                key={user.id}
                name={user.name}
                email={user.email}
                city={user.address.city}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
