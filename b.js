// class BankAccount {
//     constructor(){
//         this._balance = 0;

//     }

//     deposit (amount) {
//         this._balance += amount;
//     }
//     showBalance(){
//         console.log(`Saldo Anda: ${this._balance}`);
//     }
// }

// const akun = new BankAccount();
// akun.deposit(1000000);
// akun.showBalance();

// akun._balance = 500000;
// akun.showBalance(); // Output: Saldo Anda: 1000

class SecureAccount {
    #balance = 0;

    deposit(amount) {
        this.#balance += amount;
    }

    showBalance() {
        console.log(`Saldo Anda: ${this.#balance}`);
    }
}

const akun = new SecureAccount();
akun.deposit(1000000);
// akun.#balance = 9999;
akun.showBalance();