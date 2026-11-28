import si from 'systeminformation';

// Code starts here
// let SysInfo: { [key: string]: string } = {"user": "user", "os": "os", "cpu": "cpu", "memory": "memory"};
// for (const [key, value] of Object.entries(SysInfo)) {
//     let keyValue = (`${key}: ${value}`);
// }
// let keyValue.key: HTMLElement = document.getElementById('user') as HTMLElement;

// function getSysInfo(SysInfo: string[]): any {

// }

const cpu: HTMLElement = document.getElementById('cpu') as HTMLElement;
if (cpu: any) {
    cpu.innerHTML = si.cpu();
}