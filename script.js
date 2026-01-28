// Ask user for inputs
let length = prompt("Enter the length of the room:");
let width = prompt("Enter the width of the room:");

// Convert input from string to number
length = Number(length);
width = Number(width);

// Calculations
let area = length * width;
let perimeter = 2 * (length + width);

// Output results to console
console.log("Mini Geometry Calculator (Rectangle)");
console.log("Length:", length);
console.log("Width:", width);
console.log("Area:", area);
console.log("Perimeter:", perimeter);
