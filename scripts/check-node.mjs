const [major,minor] = process.versions.node.split('.').map(Number);
if (major < 22 || (major === 22 && minor < 12)) {
  console.error('FORGE KG requires Node.js 22.12 or newer. Installed: ' + process.versions.node);
  console.error('Install Node.js from https://nodejs.org/ and reopen the terminal.');
  process.exit(1);
}
console.log('Node.js ' + process.versions.node + ' - OK');
