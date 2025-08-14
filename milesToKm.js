function milesToKm(distance) {
    const result = distance * 1.60934;
    return result + " Km";
}
const result = milesToKm(75);
console.log(result);