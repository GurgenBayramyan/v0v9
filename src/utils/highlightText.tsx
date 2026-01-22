import React from 'react';


export const highlightText = (text: string, query: string): React.ReactNode => {
  if (!query.trim()) {
    return text;
  }

  const escapedQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(${escapedQuery})`, 'gi');
  const parts = text.split(regex);

  return (
    <>
      {parts.map((part, index) => {
        // When splitting with a capturing group, matching parts are at odd indices
        // Check if this part matches the query (case-insensitive)
        const matchRegex = new RegExp(`^${escapedQuery}$`, 'i');
        if (matchRegex.test(part)) {
          return <strong key={index}>{part}</strong>;
        }
        return <span key={index}>{part}</span>;
      })}
    </>
  );
};

