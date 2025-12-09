import React from "react";
import { FaPlus } from "react-icons/fa";
import { useRef } from "react";

const Additem = ({ newItem, setNewItem, handleSubmit }) => {
  const inputRef = useRef();
  return (
    <div>
      <form className="addForm" onSubmit={handleSubmit}>
        <label htmlFor="addItem">Add Item</label>
        <input
          type="text"
          autoFocus
          ref={inputRef}
          required
          id="addItem"
          placeholder="Add items here"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />
        <button
          type="submit"
          onClick={() => inputRef.current.focus()}
          aria-label="Add Item"
        ></button>
        <FaPlus />
      </form>
    </div>
  );
};

export default Additem;
