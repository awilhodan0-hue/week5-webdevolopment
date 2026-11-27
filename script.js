
// SpendWise Budget Tracker

// 1. Variables
let totalBudget = 0;
let totalExpenses = 0;
let remainingBalance = 0;

// 2. Collect user input
function collectBudgetInformation() {
    totalBudget = Number(
        prompt("Enter your monthly budget in KSh:")
    );

    totalExpenses = Number(
        prompt("Enter your total expenses in KSh:")
    );

    // Validate user input
    if (
        !Number.isFinite(totalBudget) ||
        !Number.isFinite(totalExpenses) ||
        totalBudget < 0 ||
        totalExpenses < 0
    ) {
        console.log("Please enter valid amounts.");
        return false;
    }

    return true;
}

// 3. Calculate remaining balance
function calculateBalance(budget, expenses) {
    return budget - expenses;
}

// 4. Display budget results
function displayResults() {
    remainingBalance = calculateBalance(
        totalBudget,
        totalExpenses
    );

    console.log("===== SPENDWISE BUDGET REPORT =====");
    console.log("Total Budget: KSh " + totalBudget);
    console.log("Total Expenses: KSh " + totalExpenses);
    console.log("Remaining Balance: KSh " + remainingBalance);

    if (remainingBalance >= 0) {
        console.log("Status: You are within your budget.");
    } else {
        console.log("Status: You have exceeded your budget.");
    }
}

// 5. Run the application
if (collectBudgetInformation()) {
    displayResults();
}
