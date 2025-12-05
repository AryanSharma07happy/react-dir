const fs=require('fs');
fs.appendFile('info.txt', 'Hello, this is a test file.', (err) => {
  if (err) {
    console.log('Error writing file:', err);
  } else {
    console.log('File written successfully');
  }
});
fs.readFile('info1.txt', 'utf-8', (err, data) => {
  if (err) {
    console.log('Error reading file:', err);
  } else {
    console.log('File contents:', data);
  }
});
