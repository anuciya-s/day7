// src/context/VoteContext.js
import React, { createContext, useState } from "react";

export const VoteContext = createContext();

export const VoteProvider = ({ children }) => {
  const [votes, setVotes] = useState({
    A: 0,
    B: 0,
    C: 0,
  });

  const addVote = (candidate) => {
    setVotes((prevVotes) => ({
      ...prevVotes,
      [candidate]: prevVotes[candidate] + 1,
    }));
  };

  // Find leading candidate
  const getLeadingCandidate = () => {
    const maxVotes = Math.max(...Object.values(votes));
    const leaders = Object.keys(votes).filter(
      (candidate) => votes[candidate] === maxVotes
    );
    return leaders.length > 1 ? "Tie" : leaders[0];
  };

  return (
    <VoteContext.Provider value={{ votes, addVote, getLeadingCandidate }}>
      {children}
    </VoteContext.Provider>
  );
};
