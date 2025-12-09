import React from "react";

import "../index.css";
import Listitems from "./Listitems";

const Content = ({ items, handleClick, handleDelete }) => {
  return (
    <>
      {items.length ? (
        <Listitems
          items={items}
          handleClick={handleClick}
          handleDelete={handleDelete}
        />
      ) : (
        <p style={{ color: "red" }}>Your list is empty!</p>
      )}
    </>
  );
};

export default Content;
