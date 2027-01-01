// // Import fs module
// import fs from 'fs';

// // Write data into a file
// fs.writeFile('data.txt', 'Hello Node.js!', (err) => {

//     if (err) {
//         console.log(err);
//     } else {
//         console.log('File written successfully!');
//     }

// });

// // Read data from file
// fs.readFile('data.txt', 'utf-8', (err, data) => {

//     if (err) {
//         console.log(err);
//     } else {
//         console.log(data);
//     }

// });

// // Append data to an existing file
// fs.appendFile('data.txt', '\nHello Node.js 2', (err) => {

//     if (err) {
//         console.log(err);
//     } else {
//         console.log('Data appended successfully!');
//     }

// });

// Import fs module
import fs from 'fs';

// Write data into a file
fs.writeFileSync('data.txt', 'Hello Node.js!');
console.log('File written successfully!');

// Read data from file
const data = fs.readFileSync('data.txt', 'utf-8');
console.log(data);

// Append data to an existing file
fs.appendFileSync('data.txt', '\nHello Node.js 2');
console.log('Data appended successfully!');

const data2 = fs.readFileSync('data.txt', 'utf-8');
console.log(data2);