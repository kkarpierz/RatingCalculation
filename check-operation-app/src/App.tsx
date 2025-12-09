import { useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState("")
  const [car, setCar] = useState("high")
  const [liquidity, setLiquidity] = useState("good")
  const [defaultRate, setDefaultRate] = useState("low")

  const [rating, setRating] = useState<string | null>(null)

  // Rating history
  type HistoryItem = {
    name: string;
    rating: string;
  }
  const [history, setHistory] = useState<HistoryItem[]>([])

  const handleClick = async () => {
    const response = await fetch("http://localhost:3000/api/calculate-rating", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      cache: "no-store",
      body: JSON.stringify({
        name,
        car,
        liquidity,
        defaultRate
      })
    })

    const data = await response.json()

    setRating(data.rating)

    // add to history
    setHistory(prev => [
      ...prev,
      { name, rating: data.rating }
    ])
  }

  type Rating =
  | "AAA"
  | "AA"
  | "A"
  | "BBB"
  | "BB"
  | "B"
  | "CCC";

  // Badge color function
  const getBadgeClass = (rating: string | null) => {
    if (!rating) return ""
    if (rating === "AAA" || rating === "AA" || rating === "A") return "badge green"
    if (rating === "BBB" || rating === "BB") return "badge orange"
    return "badge red"
  }
  

  return (
    <div className="container">
      <h1 className="title">Rating Analysis System</h1>

      <div className="card">
        <label className="label">Institution Name:</label>
        <input
          className="input"
          type="text"
          placeholder="e.g. ING Bank, PKO BP"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label className="label">CAR Ratio:</label>
        <select className="input" value={car} onChange={(e) => setCar(e.target.value)}>
          <option value="high">High (≥ 15%)</option>
          <option value="medium">Medium (10–15%)</option>
          <option value="low">Low (&lt; 10%)</option>
        </select>

        <label className="label">Financial Liquidity:</label>
        <select className="input" value={liquidity} onChange={(e) => setLiquidity(e.target.value)}>
          <option value="very_good">Very Good</option>
          <option value="good">Good</option>
          <option value="bad">Weak</option>
        </select>

        <label className="label">Default Rate:</label>
        <select className="input" value={defaultRate} onChange={(e) => setDefaultRate(e.target.value)}>
          <option value="low">Low (&lt; 2%)</option>
          <option value="medium">Medium (2–5%)</option>
          <option value="high">High (&gt; 5%)</option>
        </select>

        <button className="button" onClick={handleClick}>
          Calculate Rating
        </button>
      </div>

      {/* Rating result */}
      {rating && (
        <div className="result-rating">
          <h2>Analysis Result</h2>
          <p>
            Institution: <strong>{name}</strong><br />
            Rating: <span className={getBadgeClass(rating)}>{rating}</span>
          </p>
        </div>
      )}

      {/* History */}
      {history.length > 0 && (
        <div className="history">
          <h2>Rating History</h2>
          <ul>
            {history.map((item, index) => (
              <li key={index}>
                {item.name} → <span className={getBadgeClass(item.rating)}>{item.rating}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

export default App
