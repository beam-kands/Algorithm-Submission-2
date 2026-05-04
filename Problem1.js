
function sumDistinct(arr1, arr2) {
    let sum = 0;

    for (let i = 0; i < arr1.length; i++) {
        let found = false;

        for (let j = 0; j < arr2.length; j++) {
            if (arr1[i] === arr2[j]) {
                found = true;
                break;
            }
        }

        if (!found) {
            sum += arr1[i];
        }
    }

    for (let i = 0; i < arr2.length; i++) {
        let found = false;

        for (let j = 0; j < arr1.length; j++) {
            if (arr2[i] === arr1[j]) {
                found = true;
                break;
            }
        }

        if (!found) {
            sum += arr2[i];
        }
    }

    return sum;
}

let set1 = [3, 1, 7, 9];
let set2 = [2, 4, 1, 9, 3];

console.log("Sum of distinct elements:", sumDistinct(set1, set2));