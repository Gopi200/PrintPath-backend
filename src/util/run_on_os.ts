import { ChildProcessWithoutNullStreams, spawn } from "child_process";

/**
 * Checks if the OS is supported, starts the backend correspondingly in a child process and ports the stdout of the child process to the parent process.
 */
function init(): void {
    let child: ChildProcessWithoutNullStreams;

    if (process.platform == "win32") {
        child = startBackendWindows();
    } else if (process.platform == "linux") {
        child = startBackendLinux();
    } else {
        throw Error("OS not recognized.");
    }

    getStdout(child);
}

/**
 * Starts the backend with an npm script in a PowerShell shell. The npm script needs to be defined in package.json.
 */
function startBackendWindows(): ChildProcessWithoutNullStreams {
    // The environmental variables will be loaded into the child process, which means the parent process can't access them naturally.
    // "npm_lifecycle_event" represents the key of the npm script run in the terminal.
    // We PowerShell in a shell
    // { shell: true } is required for windows to be able to spawn a exe process.
    const child: ChildProcessWithoutNullStreams = spawn(`npm run ${process.env.npm_lifecycle_event}:${process.platform}`, { shell: true });
    return child;
}

/**
 * Starts the backend with an npm script in a default Linux shell. The npm script needs to be defined in package.json.
 */
function startBackendLinux(): ChildProcessWithoutNullStreams {
    // The environmental variables will be loaded into the child process, which means the parent process can't access them naturally.
    // process.env.npm_lifecycle_event represents the key of the npm script run in the terminal.
    const child: ChildProcessWithoutNullStreams = spawn("npm", ["run", `${process.env.npm_lifecycle_event}:${process.platform}`]);
    return child;
}

/**
 * Ports the stdout from child process to the stdout of the parent process.
 * @param child The child process which will run the backend.
 */
function getStdout(child: ChildProcessWithoutNullStreams): void {
    // Turns the varable data from an object to a string for ease of use.
    child.stdout.setEncoding('utf8');
    child.stdout.on('data', (data: string) => {
        // stdout from the child process is not visible from the parent process, so we write to the parent process stdout as well.
        // We don't use console.log(), as it a wrapper around process.stdout.write() which adds extra newlines.
        process.stdout.write(data);
    });
}

init();