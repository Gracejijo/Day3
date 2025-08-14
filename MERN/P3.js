function findLargestNumber(numbers) 
{
    if (numbers.length === 0) return null; 
    let max = numbers[0];
    for (let i = 1; i < numbers.length; i++) 
    {
        if (numbers[i] > max) 
        {
            max = numbers[i];
        }
    }
    return max;
}
const myArray = [3, 7, 2, 9, 5];
console.log(findLargestNumber(myArray));  
