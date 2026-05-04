
function dotProduct(v1, v2) {
    let ps = 0;

    for (let i = 0; i < v1.length; i++) {
        ps += v1[i] * v2[i];
    }

    return ps;
}

function checkOrthogonal(vectors) {
    for (let i = 0; i < vectors.length; i++) {
        for (let j = i + 1; j < vectors.length; j++) {

            let result = dotProduct(vectors[i], vectors[j]);

            if (result === 0) {
                console.log(`Vector ${i} and Vector ${j} are orthogonal`);
            } else {
                console.log(`Vector ${i} and Vector ${j} are NOT orthogonal`);
            }
        }
    }
}

let vectors = [
    [1, 2, 3],
    [-3, 2, 1],
    [1, 0, -1]
];

checkOrthogonal(vectors);