import React from "react";

export default function Calculation() {
  let add = (a: number, b: number): number => a + b;
  let subtract = (a: number, b: number): number => a - b;
  let multiply = (a: number, b: number): number => a * b;
  let divide = (a: number, b: number): number => a / b;
  return (
    <div>
      <h3>Danh sách kết quả</h3>
      <p>10 + 10 = {add(10, 10)}</p>
      <p>10 - 10 = {subtract(10, 10)}</p>
      <p>10 * 10 = {multiply(10, 10)}</p>
      <p>10 / 10 = {divide(10, 10)}</p>
    </div>
  );
}
