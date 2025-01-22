import { ChildProcessWithoutNullStreams, spawn } from "child_process";

/**
 * Checks if the OS is supported, starts the backend correspondingly in a child process and ports the stdout of the child process to the parent process.
 * @author Dewin van Zaanen
 */
function init(): void {
    let child: ChildProcessWithoutNullStreams;

    if (process.platform == "win32") {
        // { shell: true } is required for windows to be able to spawn an exe process.
        child = startBackend({ shell: true });
    } else if (process.platform == "linux") {
        child = startBackend({});
    } else {
        throw Error("OS not recognized.");
    }

    getStdout(child);
}

/**
 * Starts the backend with an npm script in a default Linux shell or PowerShell shell. The npm script needs to be defined in package.json.
 * @param options The options we want to use when spawning the child process. Refer to https://nodejs.org/api/child_process.html#child_processspawncommand-args-options for possible options.
 * @author Dewin van Zaanen
 */
function startBackend(options: Object): ChildProcessWithoutNullStreams {
    // The environmental variables will be loaded into the child process, which means the parent process can't access them naturally.
    // process.env.npm_lifecycle_event represents the key of the npm script run in the terminal.
    // For Windows we're expecting to run PowerShell in the child process.
    const child: ChildProcessWithoutNullStreams = spawn("npm", ["run", `${process.env.npm_lifecycle_event}:${process.platform}`], options);
    return child;
}

/**
 * Ports the stdout from child process to the stdout of the parent process.
 * @param child The child process which will run the backend.
 * @author Dewin van Zaanen
 */
function getStdout(child: ChildProcessWithoutNullStreams): void {
    // Turns the varable data from an object to a string for ease of use.
    child.stdout.setEncoding('utf8');

    // stdout/stderror from the child process is not visible from the parent process, so we write the data to the parent process stdout to be visible.
    // We don't use console.log(), as it a wrapper around process.stdout.write() which adds extra newlines.
    child.stdout.on('data', (data: string) => {
        process.stdout.write(data);
    });
    child.stderr.on('data', (data: string) => {
        process.stdout.write(data);
    });
}

init();