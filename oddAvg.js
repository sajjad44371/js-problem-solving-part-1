function oddAverage(arr) {
    const oddNumber = [];
    for(const number of arr) {
        if(number % 2 !== 0) {
            oddNumber.push(number);
        }
    }

    let sum = 0;
    for(const num of oddNumber) {
        sum = sum + num;
    }
    const avg = sum / oddNumber.length;
    return avg;
      
}

const numbers = [2, 45, 34, 53, 67, 12, 99, 90];
const result = oddAverage(numbers);
console.log(result);