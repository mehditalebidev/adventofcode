import * as fs from 'fs';

const isFresh = (ingredient: number) => {
    return ranges.some(range => ingredient >= range.start && ingredient <= range.end)
}


const words = fs.readFileSync('./input.txt', 'utf-8');
const arr = words.split("\n\n")
const ranges: { start: number, end: number }[] = arr[0].split('\n').map(a => {
    const temp = a.split('-')
    return { start: parseInt(temp[0]), end: parseInt(temp[1]) }
})
const ingredients: number[] = arr[1].split('\n').map((a) => parseInt(a))
// console.log(ranges)
// console.log(ingredients)

let freshCount = 0
ingredients.forEach(ingredient => {
    // console.log(`ingredient:${ingredient} isFresh ${isFresh(ingredient)}`)
    if (isFresh(ingredient)) {
        freshCount += 1
    }
}
)

console.log('count of fresh ingredients: ' , freshCount)


