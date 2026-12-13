import * as fs from 'fs';

//Parse input
const words = fs.readFileSync('./input.txt', 'utf-8');
const arr = words.split("\n\n")
const ranges: { start: number, end: number }[] = arr[0].split('\n').map(a => {
    const temp = a.split('-')
    return { start: parseInt(temp[0]), end: parseInt(temp[1]) }
})


//Define the ranges without overlaps
let finalRanges: { start: number, end: number }[] = []
ranges.forEach(range => {
    let rangeToBeAdded = range;
    finalRanges.forEach(finalRange => {
        rangeToBeAdded = findAndReplaceOverlaps(rangeToBeAdded, finalRange);
    })
    if (!finalRanges.includes(rangeToBeAdded))
        finalRanges.push(rangeToBeAdded)
})
console.log(finalRanges)

//Calculate the total lenght of all ranges
let lengths = 0
finalRanges.forEach(range => {
    lengths += range.end - range.start + 1
});
console.log(lengths)


function findAndReplaceOverlaps(rangeToBeAdded: { start: number; end: number; }, finalRange: { start: number; end: number; }) {
    if (rangeToBeAdded.start >= finalRange.start && rangeToBeAdded.start <= finalRange.end) {
        rangeToBeAdded = {
            start: Math.min(rangeToBeAdded.start, finalRange.start),
            end: Math.max(rangeToBeAdded.end, finalRange.end)
        };
        finalRanges = finalRanges.filter(f => !(f.start == finalRange.start && f.end == finalRange.end));
    } else if (rangeToBeAdded.end <= finalRange.end && rangeToBeAdded.end >= finalRange.start) {
        rangeToBeAdded = {
            start: Math.min(rangeToBeAdded.start, finalRange.start),
            end: Math.max(rangeToBeAdded.end, finalRange.end)
        };
        finalRanges = finalRanges.filter(f => !(f.start == finalRange.start && f.end == finalRange.end));
    }
    else if (rangeToBeAdded.start <= finalRange.start && rangeToBeAdded.end >= finalRange.end) {
        rangeToBeAdded = {
            start: Math.min(rangeToBeAdded.start, finalRange.start),
            end: Math.max(rangeToBeAdded.end, finalRange.end)
        };
        finalRanges = finalRanges.filter(f => !(f.start == finalRange.start && f.end == finalRange.end));
    }
    return rangeToBeAdded;
}