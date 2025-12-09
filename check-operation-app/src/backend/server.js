const express = require('express')
const cors = require('cors')

const app = express()
app.use(cors())
app.use(express.json())

// Lista dozwolonych operacji
const allowedOperations =  ["aaa", "aa+", "aa", "aa-", "a+", "a", "a-"]
//["scoring", "riskA", "dodaj", "test", "increment", "plus"]

app.post("/api/check-operation", (req, res) => {
  const { type } = req.body

  // Sprawdzenie czy wpisany typ operacji jest dozwolony
  const isAllowed = allowedOperations.includes(type?.toLowerCase())

  res.json({ allowed: isAllowed })
})

app.listen(3000, () => {
  console.log("API działa na http://localhost:3000")
})

app.post("/api/calculate-rating", (req, res) => {
    const { name, car, liquidity, defaultRate } = req.body
  
    let score = 0
  
    // CAR
    if (car === "high") score += 3
    if (car === "medium") score += 2
    if (car === "low") score += 1
  
    // Liquidity
    if (liquidity === "very_good") score += 3
    if (liquidity === "good") score += 2
    if (liquidity === "bad") score += 1
  
    // Default Rate
    if (defaultRate === "low") score += 3
    if (defaultRate === "medium") score += 2
    if (defaultRate === "high") score += 1
  
    // NOWA skala – z AAA na szczycie
    let rating = "CCC"
  
    if (score === 9) {
      rating = "AAA"
    } else if (score === 8) {
      rating = "AA"
    } else if (score === 7) {
      rating = "A"
    } else if (score === 6) {
      rating = "BBB"
    } else if (score === 5) {
      rating = "BB"
    } else if (score === 4) {
      rating = "B"
    } else {
      rating = "CCC"
    }
  
    res.json({ rating })
  })
  