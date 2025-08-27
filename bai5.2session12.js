let n=+prompt("hãy nhập một số nguyên:");
if(n<0||isNaN(n)){
    alert("số nhập vào không hợp lệ.");
}
else{let result=1;
    for(let i=1;i<=n;i++){
    result*=i;
}
alert(`Giai thừa của ${n} là ${result}`);}