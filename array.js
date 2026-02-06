

function sumOfNumbers(numbers){
    let sum = 0
    for(const number of numbers){
        let sum = 0 ;
        console.log(number);
        sum = sum + number;
    }
    return sum;
}
const numbs = [ 4, 2, 1, 6];
const sum = sumOfNumbers(numbs);
console.log('sum of number is', sum);


