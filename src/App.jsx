import { useState, useEffect } from "react";

  async function exportJson(searchTerm) {
    const source = await fetch(`https://employees-three.vercel.app/employees/search/${searchTerm}`);
    const data = await source.json()
    return data;
  }

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [result, setResult] = useState(null);

  useEffect (() => {
    if (searchTerm) {
      exportJson(searchTerm)
      .then((data) => setResult(data))

    }
  }, [searchTerm]);

  return (
    <div>
      <h1>🔍 Employee Search</h1>
      <input 
        type="text" 
        placeholder="Type a name" 
        value={searchTerm} 
        onChange={(e) => setSearchTerm(e.target.value)} 
      />
      <>
        <ul>
          {searchTerm && result && 
            result.map(individual => {
              return (  
                <li key={individual.id}>
                  <strong>Employee Name: </strong>{individual.name}
                  <br/>
                  <strong>Position: </strong>{individual.position}
                  <br/>
                  <strong>Department: </strong>{individual.department}
                  <br/>
                  <strong>Year in Company: </strong>{individual.yearAtCompany}
                  <br/>
                </li>
              )
            })
          }
        </ul>  
      </>
    </div>
  );
}

// {
//   "id": 2,
//   "name": "Brian Smith",
//   "position": "Project Manager",
//   "department": "Operations",
//   "yearsAtCompany": 5
// }