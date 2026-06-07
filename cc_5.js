// Employee Data
const employees = [
    { name: "Alice", hourlyRate: 20, hoursWorked: 38 },
    { name: "Bob", hourlyRate: 18, hoursWorked: 45 },
    { name: "Christian", hourlyRate: 22, hoursWorked: 50},
    { name: "Diana", hourlyRate: 25, hoursWorked: 40 }
];

// Base Pay Function
function calculateBasePay(rate, hours) {
    const regularHours = Math.min(hours, 40);
    return regularHours * rate;
}

// Overtime Pay
function calculateOvertimePay(rate, hours) {
    if (hours > 40) {
        const overtimeHours = hours - 40;
        return overtimeHours * rate * 1.5;
    }
    return 0;
}

// Tax Deduction
function calculateTaxes(grossPay) {
    return grossPay * 0.15;
}

// Payroll for one employee
function processPayroll(employee) {
    const basePay = calculateBasePay(employee.hourlyRate, employee.hoursWorked);
    const overtimePay = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked);
    const grossPay = basePay + overtimePay;
    const taxes = calculateTaxes(grossPay);
    const netPay = grossPay - taxes;

    return {
        name: employee.name,
        basePay: basePay.toFixed(2),
        overtimePay: overtimePay.toFixed(2),
        grossPay: grossPay.toFixed(2),
        netPay: netPay.toFixed(2)
    };
}

console.log(calculateBasePay(20,45));
console.log(calculateOvertimePay(20,45));
console.log(calulateTaxes(1000));

// Loop through Employee Array
console.log("\n--- Payroll Report ---");

for (const emp of employees) {
    const payroll = processPayroll(emp);
    console.log(payroll);
}