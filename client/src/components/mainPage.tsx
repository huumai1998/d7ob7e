import React from "react";

export const MainPage = () => {
  return (
    <div className="flex items-center justify-center h-screen mb-12 bg-fixed bg-center bg-[url('../images/test.jpg')]">
      <div className=" absolute top-0 left-0 right-0 bottom-0 bg-black/70" />
      <div>
        <h2>Heading</h2>
        <p>Message</p>
        <button>Book</button>
      </div>
    </div>
  );
};
