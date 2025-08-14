// method 1
function inchToFeet(heightInch) {
    const feet = parseInt(heightInch / 12);
    const inch = heightInch % 12;
    const result = feet + " ft " + inch + " inch.";
    return result;
}

const height = inchToFeet(78);
console.log(height);

// method 2
function inchToFeet2(heightInch2) {
    const result = heightInch2 / 12;
    return result;
}
const height2 = inchToFeet2(78);
console.log(height2);