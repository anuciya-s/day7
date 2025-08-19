// src/pages/VotingPage.js
import React, { useContext } from "react";
import { VoteContext } from "../context/VoteContext";
import { Link } from "react-router-dom";

const VotingPage = () => {
  const { votes, addVote, getLeadingCandidate } = useContext(VoteContext);

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Voting Page</h1>
      {Object.keys(votes).map((candidate) => (
        <div key={candidate} style={{ margin: "10px" }}>
          <h2>Candidate {candidate}: {votes[candidate]} votes</h2>
          <button onClick={() => addVote(candidate)}>Vote</button>
        </div>
      ))}
      <h2>Leading Candidate: {getLeadingCandidate()}</h2>
      <Link to="/results">Go to Results</Link>
    </div>
  );
};

export default VotingPage;
