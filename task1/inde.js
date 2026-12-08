
function memoize(fn) {
    let obj = {};

    return function(x) {
        let key = x;

        if (obj.hasOwnProperty(key)) {
            console.log("from cache");
            return obj[key];
        }

        let res = fn(x);
        obj[key] = res;
        return obj[key];
    };
}

const factorial = memoize((n) => {
    if (n === 0 || n === 1) {
        return 1;
    }

    return n * factorial(n - 1);
});

console.log(factorial(6));
console.log(factorial(6));
