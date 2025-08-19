// src/pages/ResultsPage.js
import React, { useContext } from "react";
import { VoteContext } from "../context/VoteContext";
import { Link } from "react-router-dom";

const ResultsPage = () => {
  const { votes, getLeadingCandidate } = useContext(VoteContext);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Results Page</h1>
      {Object.keys(votes).map((candidate) => (
        <h2 key={candidate}>
          Candidate {candidate}: {votes[candidate]} votes
        </h2>
      ))}
      <h2>Leading Candidate: {getLeadingCandidate()}</h2>
      <Link to="/">Back to Voting</Link>
    </div>
  );
};

export default ResultsPage;
