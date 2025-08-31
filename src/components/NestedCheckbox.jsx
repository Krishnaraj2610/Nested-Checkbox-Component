import React, { useState } from "react";

const data = [
  {
    id: "fruits",
    label: "Fruits",
    children: [
      { id: "apple", label: "Apple" },
      { id: "banana", label: "Banana" },
      { id: "orange", label: "Orange" },
    ],
  },
  {
    id: "vegetables",
    label: "Vegetables",
    children: [
      { id: "carrot", label: "Carrot" },
      { id: "broccoli", label: "Broccoli" },
      { id: "spinach", label: "Spinach" },
    ],
  },
];

const NestedCheckbox = () => {
  const [checkedItems, setCheckedItems] = useState({});

  const handleCheckAll = (e) => {
    const isChecked = e.target.checked;
    const newChecked = {};
    if (isChecked) {
      data.forEach((category) => {
        newChecked[category.id] = true;
        category.children.forEach((child) => {
          newChecked[child.id] = true;
        });
      });
    }
    setCheckedItems(newChecked);
  };

  const handleParentCheck = (categoryId, children, e) => {
    const isChecked = e.target.checked;
    setCheckedItems((prev) => {
      const updated = { ...prev, [categoryId]: isChecked };
      children.forEach((child) => {
        updated[child.id] = isChecked;
      });
      return updated;
    });
  };

  const handleChildCheck = (categoryId, children, childId, e) => {
    const isChecked = e.target.checked;
    setCheckedItems((prev) => {
      const updated = { ...prev, [childId]: isChecked };

      const allChecked = children.every((child) => updated[child.id]);
      const noneChecked = children.every((child) => !updated[child.id]);

      if (allChecked) {
        updated[categoryId] = true;
      } else if (noneChecked) {
        updated[categoryId] = false;
      } else {
        updated[categoryId] = "indeterminate";
      }
      return updated;
    });
  };

  const isIndeterminate = (id) => checkedItems[id] === "indeterminate";

  const allChecked =
    data.every(
      (category) =>
        checkedItems[category.id] === true ||
        checkedItems[category.id] === "indeterminate"
    ) && Object.keys(checkedItems).length > 0;

  return (
    <div>
      <div>
        <input
          type="checkbox"
          checked={allChecked}
          onChange={handleCheckAll}
        />
        <label>Select All</label>
      </div>
      {data.map((category) => (
        <div key={category.id} style={{ marginTop: "10px" }}>
          <input
            type="checkbox"
            checked={checkedItems[category.id] === true}
            ref={(el) => {
              if (el) el.indeterminate = isIndeterminate(category.id);
            }}
            onChange={(e) => handleParentCheck(category.id, category.children, e)}
          />
          <label style={{ fontWeight: "bold" }}>{category.label}</label>
          <div style={{ marginLeft: "20px" }}>
            {category.children.map((child) => (
              <div key={child.id}>
                <input
                  type="checkbox"
                  checked={checkedItems[child.id] || false}
                  onChange={(e) =>
                    handleChildCheck(category.id, category.children, child.id, e)
                  }
                />
                <label>{child.label}</label>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default NestedCheckbox;
