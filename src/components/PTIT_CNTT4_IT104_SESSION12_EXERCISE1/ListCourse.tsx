import React from "react";

export default function ListCourse() {
  let coures = [
    {
      id: 1,
      name: "HTML",
    },
    {
      id: 2,
      name: "CSS",
    },
    {
      id: 3,
      name: "JavaScript",
    },
    {
      id: 4,
      name: "ReactJs",
    },
  ];
  return (
    <div>
      <h3>Danh sách khoá học</h3>
      <ol>
        {coures.map((coures) => {
          return <li key={coures.id}> {coures.name}</li>;
        })}
      </ol>
    </div>
  );
}
