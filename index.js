var motoGP = [
  {
    circuit: 'Losail',
    location: 'Qatar',
    winner: {
        firstName: 'Andrea',
        lastName: 'Dovizioso',
        country: 'Italy'
    }
  },
  {
    circuit: 'Autodromo',
    location: 'Argentine',
    winner: {
        firstName: 'Cal',
        lastName: 'Crutchlow',
        country: 'UK'
    }
  },
  {
    circuit: 'De Jerez',
    location: 'Spain',
    winner: {
        firstName: 'Valentino',
        lastName: 'Rossi',
        country: 'Italy'
    }
  },
  {
    circuit: 'Mugello',
    location: 'Italy',
    winner: {
        firstName: 'Andrea',
        lastName: 'Dovizioso',
        country: 'Italy'
    }
  }
]

let express = require('express')

let app = express();
const port = 8000;

app.get('/', (req, res) => {
  res.json(motoGP);
});

app.get('/country', (req, res) => {
  const groupedByLocation = motoGP.reduce((acc, race) => {
    const location = race.location;
    if (!acc[location]) {
      acc[location] = [];
    }
    acc[location].push({
      circuit: race.circuit,
      winner: `${race.winner.firstName} ${race.winner.lastName}`
    });
    return acc;
  }, {});

  res.json(groupedByLocation);
});

app.get('/name', (req, res) => {
  const groupedByWinnerName = motoGP.reduce((acc, race) => {
    const fullName = `${race.winner.firstName} ${race.winner.lastName}`; 
    if (!acc[fullName]) {
      acc[fullName] = [];
    }
    acc[fullName].push({
      circuit: race.circuit,
      location: race.location,
      country: race.winner.country
    });
    return acc;
  }, {});

  res.json(groupedByWinnerName);
});

app.use((req, res) => {
  res.status(400).send("Bad Request");
});

var server = app.listen(port, () => {
  console.log(`Server running on port:${port}`)
})

// const server = http.createServer((req, res) => {
//   res.statusCode = 200;
//   res.setHeader('Content-Type', 'application/json');
//   res.end(JSON.stringify(motoGP));
// });

// server.listen(port, hostname, () => {
//   console.log(`Server running at http://${hostname}:${port}/`);
// });

