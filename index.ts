import si from 'systeminformation';

si.cpu().then(data => {
    console.log(`CPU Brand: ${data.brand}`);
    console.log(`Cores: ${data.cores}`);
    console.log(`Speed: ${data.speed} MHz`);
});

// Example: Get system info
si.system().then(data => {
    console.log(`Manufacturer: ${data.manufacturer}`);
    console.log(`Product: ${data.product}`);
});
