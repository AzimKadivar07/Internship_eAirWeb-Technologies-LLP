// Create URL
const myURL = new URL('https://azimkadivar.com');

// Add pathname
myURL.pathname = '/profile';

// Add search parameters
myURL.searchParams.append('name', 'Azim Kadivar');
myURL.searchParams.append('role', 'Full Stack Developer');

// Add hash
myURL.hash = '#about';

// Display complete URL
console.log('My URL:', myURL.href);

// Display individual URL parts
console.log('Protocol:', myURL.protocol);
console.log('Hostname:', myURL.hostname);
console.log('Pathname:', myURL.pathname);
console.log('Search:', myURL.search);
console.log('Hash:', myURL.hash);