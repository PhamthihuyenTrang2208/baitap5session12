let a = Number(prompt(`hãy nhập vào số tiền ban đầu gửi vào ngân hàng:`));
let b = Number(prompt(`hãy nhập vào số tháng :`));
let c = Number(prompt("Hãy nhập vào số lãi suất hàng tháng:"));
let sum=a;
let result=0;
for(let i=1;i<=b;i++){
    sum= sum*(1+c);
    result +=sum;
}
alert(`Tiền lãi nhận được sau ${b}tháng là ${result-a}. `);