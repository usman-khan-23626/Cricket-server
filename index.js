import express from 'express';

import { getAllPlayers, getHighestRunScorer,getPlayerById,getPlayersByRole,getHighestWicketTaker,getHighestIndividualScore,getBestBowlingFigures} from "./module.js" 
const app = express();

// Define a basic route
app.get('/', (req, res) => {
  res.send('Welcom to Pakistan Cricket Team Info Server');
});

app.get('/allplayers', (req, res) => {
  res.send(getAllPlayers())
});
app.get('/highestscorer',(req, res) => {
  res.send(getHighestRunScorer());
});
app.get('/playerbyid',(req, res) => {
  res.send(getPlayerById(3));
});
app.get('/playerbyrole',(req, res) => {
  res.send(getPlayersByRole("All-rounder"));
});

app.get('/highest-wicket-taker',(req, res) => {
  res.send(getHighestWicketTaker());
});
app.get('/highest-indiviual-scoror',(req, res) => {
  res.send(getHighestIndividualScore());
});
app.get('/best-bowling',(req, res) => {
  res.send(getBestBowlingFigures());
});


// Start the server and listen on the specified port
app.listen(3000, () => {
  console.log("Server is running at 3000");
});
