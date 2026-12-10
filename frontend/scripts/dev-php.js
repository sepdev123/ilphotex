import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const frontendDirectory = resolve(fileURLToPath(new URL('.', import.meta.url)), '..');
const projectRoot = resolve(frontendDirectory, '..');
const phpCli = process.env.PHP_CLI
    || (existsSync('C:\\xampp\\php\\php.exe') ? 'C:\\xampp\\php\\php.exe' : 'php');
const viteCli = resolve(frontendDirectory, 'node_modules', 'vite', 'bin', 'vite.js');

const phpServer = spawn(phpCli, ['-S', '127.0.0.1:8000', '-t', projectRoot, 'api/router.php'], {
    cwd: projectRoot,
    stdio: 'inherit',
});
const frontendServer = spawn(process.execPath, [viteCli, '--host', '127.0.0.1'], {
    cwd: frontendDirectory,
    stdio: 'inherit',
});
const servers = [phpServer, frontendServer];
let stopping = false;

function stopServers() {
    if (stopping) return;
    stopping = true;
    for (const server of servers) {
        if (server.exitCode === null) server.kill();
    }
}

for (const server of servers) {
    server.on('error', (error) => {
        console.error(`Unable to start a development server: ${error.message}`);
        process.exitCode = 1;
        stopServers();
    });
    server.on('exit', (code) => {
        if (!stopping) {
            process.exitCode = code ?? 1;
            stopServers();
        }
    });
}

process.on('SIGINT', stopServers);
process.on('SIGTERM', stopServers);
