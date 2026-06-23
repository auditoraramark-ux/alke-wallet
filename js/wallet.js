// Inicializar datos globales si no existen
if (!localStorage.getItem('wallet_balance')) {
    localStorage.setItem('wallet_balance', '500000'); // Saldo inicial: $500,000
    const initialTransactions = [
        { type: 'income', amount: 500000, details: 'Saldo Inicial Obligatorio', date: new Date().toLocaleString() }
    ];
    localStorage.setItem('wallet_txs', JSON.stringify(initialTransactions));
    localStorage.setItem('wallet_contacts', JSON.stringify(['Juan Pérez', 'María Lyon', 'Carlos Delgado', 'Ana Gabriel', 'Roberto Muñoz']));
}

// Funciones core auxiliares
function getBalance() {
    return parseInt(localStorage.getItem('wallet_balance'));
}

function updateBalance(newBalance) {
    localStorage.setItem('wallet_balance', newBalance.toString());
}

function getTransactions() {
    return JSON.stringify(localStorage.getItem('wallet_txs')) ? JSON.parse(localStorage.getItem('wallet_txs')) : [];
}

function addTransaction(type, amount, details) {
    const txs = getTransactions();
    txs.unshift({ type, amount, details, date: new Date().toLocaleString() });
    localStorage.setItem('wallet_txs', JSON.stringify(txs));
}
