export const getIcon = (platform) => {
    switch (platform) {
        case 'win32':            
            return '<i class="bi bi-windows"></i>'
        case 'darwin':
            return '<i class="bi bi-apple"></i>'
        case 'linux':
            return '<i class="bi bi-tux"></i>'
        default:            
            return '<i class="bi bi-cpu"></i>'
    }
}