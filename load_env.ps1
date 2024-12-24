<#

To be able to load environmental variables for Windows you'll need to do the following.

Enter the following command in your terminal to have npm scripts use PowerShell as the standard shell.
npm config set script-shell "C:\\Windows\\System32\\WindowsPowerShell\\v1.0\\powershell.exe"

To be able to load in the environmental variables (and keep them hidden from the terminal) you need to be able to run PowerShell scripts.
This is turned off by default, you can enable running PowerShell scripts by doing the following:
1) Open PowerShell as administrator.
2) Enter the following command:
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned
3) Enter "A" to say yes for all.
You can now run npm start.

#>

# Piping Get-Content into foreach reads the content line by line.
Get-Content sqlcred.env | foreach {
    # Splits the line into the a key and value.
    $key, $value = $_.split('=')
    # Sets the key and value into environmental variables.
    Set-Content env:\$key $value
}