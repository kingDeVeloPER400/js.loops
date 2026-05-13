
console.log("FOR LOOP");

for (let i = 1; i <= 5; i++) {
    console.log(i);
}


console.log("WHILE LOOP");

let a = 1;

while (a <= 5) {
    console.log(a);
    a++;
}


console.log("DO WHILE LOOP");

let b = 1;

do {
    console.log(b);
    b++;
} while (b <= 5);


console.log("BREAK");

for (let i = 1; i <= 10; i++) {

    if (i === 6) {
        break;
    }

    console.log(i);
}

console.log("CONTINUE");

for (let i = 1; i <= 5; i++) {

    if (i === 3) {
        continue;
    }

    console.log(i);
}


/// TABLE OF 2
console.log("TABLE OF 2");

for (let i = 1; i <= 10; i++) {
    console.log("2 x " + i + " = " + (2 * i));
}