// The Viclass workspace links `lib-mathlive/dist`, so the built folder needs its own package.json
const fs = require('fs');
const path = require('path');

fs.copyFileSync(path.join(__dirname, 'package.dist.json'), path.join(__dirname, 'dist', 'package.json'));
