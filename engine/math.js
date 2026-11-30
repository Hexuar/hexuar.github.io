// Rounds a floating-point number to n digits
Math.roundF = function (x, n = 0) {
    let N = Math.pow(10,n);
    return Math.round(x * N) / N;
}

// Rounds to n decimals
Math.toFixed = function(number, n) {
    return parseFloat(number.toFixed(n))
}

// Rounds to n significant digits
Math.toPrecision = function(number, n) {
    return parseFloat(number.toPrecision(n))
}

// Distance between points a & b
Math.distance = function(posA, posB) {
    return Math.sqrt(Math.pow(posB.x - posA.x, 2) + Math.pow(posB.y - posA.y, 2));
}

// Square
Math.sq = function(x) {
    return Math.pow(x, 2);
}

// Random integer
Math.randInt = function(n) {
  return Math.floor(Math.random() * n);
}