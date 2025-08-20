document.getElementById('calculateBtn').addEventListener('click',calculateLoan);
//👉 When you click the "Calculate" button (with ID calculateBtn), JavaScript calls the calculateLoan() function.
function calculateLoan() {
    const loanAmount = parseFloat(document.getElementById('loanAmountInput').value);
     const interestRate = parseFloat(document.getElementById('InterestRateInput').value);
      const loanTerm = parseFloat(document.getElementById('loanTermInput').value);

    if(isNaN(loanAmount) || isNaN(interestRate) || isNaN(loanTerm)) {
        alert('Please enter valid numbers for all fields.');
        return
    }
    const monthlyInterest= interestRate / 100 / 12;
     //interestRate is in percentage (e.g., 12 for 12%).

//   / 100 → converts percentage into decimal (e.g., 12% → 0.12).

//   / 12 → divides annual rate into 12 months.
const totalPayments = loanTerm ;
//loanTerm is in months (e.g., 12 for 1 year, 24 for 2 years).
const monthlyPayment = (loanAmount * monthlyInterest) / (1 - Math.pow(1 + monthlyInterest, -totalPayments));
   const totalInterest = (monthlyPayment * totalPayments) - loanAmount; 

   displayResult(monthlyPayment, totalInterest);
}

function displayResult(monthlyPayment,totalInterest){
   const resultDiv =document.getElementById("result")
    resultDiv.innerHTML = `
         <h3>Monthly Payment : ${monthlyPayment.toFixed(2)}</h3>
            <h3>Total Interest Paid : ${totalInterest.toFixed(2)}</h3>
    `;
}




// loanAmountInput → Total money you borrow (e.g., 100,000).

// InterestRateInput → Annual interest rate in percent (e.g., 12%).

// loanTermInput → Total time in months (e.g., 12 for 1 year, 24 for 2 years).

// parseFloat converts input (text) into a number.


///////////////////////////////////////////////////////////////////////////////
// If the user leaves a field empty or types wrong values, it shows an alert message.

// return; stops the function so it doesn’t calculate with invalid values.
/////////////////////////////////////////////////////////////////////////
// Convert Interest Rate into Monthly Rate
// First /100 → Converts percentage into decimal (12% → 0.12).

// Then /12 → Converts annual interest into monthly (0.12 ÷ 12 = 0.01).

// So monthly interest = 1%.
///////////////////////////////////////////////////
// Total Number of Payments
// Loan term is already in months, so if loanTerm = 24 → you make 24 payments.
/////////////////////////////////////////////////////*css*/`

// Formula for Monthly Payment
// Formula:

// M = P * r / (1 - (1 + r)^-n)


// Where:

// M = Monthly Payment

// P = Loan Amount

// r = Monthly Interest Rate

// n = Total Payments
/////////////////////////////*css*/`
    // Total Interest
// Multiply monthly payment × number of months = total money paid.

// Subtract the original loan amount = interest paid.
/////////////////////////////////////////
// Display Result
// Finds the <div id="result">.

// Shows the monthly payment and total interest inside it.

// .toFixed(2) → rounds numbers to 2 decimal places (like 1234.56).