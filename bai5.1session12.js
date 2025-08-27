let a = 0;
let b = 1;
let n;
for(let count = 0;count < 100;count++){
    console.log(a);
    n = a+ b;
    a = b ;
    b = n;
}