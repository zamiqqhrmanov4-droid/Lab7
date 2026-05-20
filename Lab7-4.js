function calculateFactorial(n) {
    let result = 1;
    
    for (let i = 1; i <= n; i++) {
        result *= i; // result = result * i
    }
    
    console.log(n + "! = " + result);
}

// 8! hesablamaq üçün çağırırıq
calculateFactorial(8);