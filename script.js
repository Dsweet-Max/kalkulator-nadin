// Variabel status
let currentMode = 'R'; 
let currentUnit = 'Ω';

// Fungsi switch tab
function setMode(mode, btn) {
    currentMode = mode;
    
    // UI Update tombol
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    // Update Label & Unit
    const unitLabel = document.getElementById('unit-label');
    const resultType = document.getElementById('result-type');
    
    if(mode === 'R') {
        currentUnit = 'Ω';
        unitLabel.innerText = 'Ohm - Ω';
        resultType.innerText = 'Resistansi';
    } else if(mode === 'C') {
        currentUnit = 'F';
        unitLabel.innerText = 'Farad - F';
        resultType.innerText = 'Kapasitansi';
    } else {
        currentUnit = 'H';
        unitLabel.innerText = 'Henry - H';
        resultType.innerText = 'Induktansi';
    }

    resetResult();
}

// Reset tampilan
function resetResult() {
    document.getElementById('result-display').innerHTML = `0.00 <span id="result-unit">${currentUnit}</span>`;
    document.getElementById('error-message').style.display = 'none';
}

// Logika hitung
function calculate() {
    const input = document.getElementById('values').value;
    const type = document.getElementById('connection-type').value;
    const error = document.getElementById('error-message');

    error.style.display = 'none';

    // Parse input
    const values = input.split(',')
        .map(v => parseFloat(v.trim()))
        .filter(v => !isNaN(v) && v > 0);

    if (values.length === 0) {
        error.innerText = "Masukkan angka yang valid (pisahkan dengan koma)";
        error.style.display = 'block';
        return;
    }

    let total = 0;

    if (currentMode === 'R' || currentMode === 'L') {
        if (type === 'seri') {
            total = values.reduce((a, b) => a + b, 0);
        } else {
            total = 1 / values.reduce((a, b) => a + (1 / b), 0);
        }
    } else {
        // Kapasitor rumus terbalik
        if (type === 'seri') {
            total = 1 / values.reduce((a, b) => a + (1 / b), 0);
        } else {
            total = values.reduce((a, b) => a + b, 0);
        }
    }

    showResult(total);
}

function showResult(val) {
    const display = document.getElementById('result-display');
    display.innerHTML = `${Number(val.toFixed(4))} <span id="result-unit">${currentUnit}</span>`;
}