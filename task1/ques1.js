//Rest Currying Function

function add(x, y, z) {
    return x + y - z;
}

function curryConverter(fn) {
    return function curried(...args) {
        if (args.length >= fn.length) {
            return fn(...args);
        }

        return (...nextArgs) => curried(...args, ...nextArgs);
    };
}

const res = curryConverter(add);
console.log(add(10, 20, 30)); 

console.log(res(10)(20)(30)); 
console.log(res(10, 20)(30));
console.log(res(10)(20, 30));
console.log(res(10, 20, 30));