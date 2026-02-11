const nameInput = document.getElementById('name');
const ageInput = document.getElementById('age');
const termsCheckbox = document.getElementById('terms');
const verifyBtn = document.getElementById('verifyBtn');
const result = document.getElementById('result');
ageInput.addEventListener('input', function() {
    if (ageInput.value === '18') {
        verifyBtn.disabled = false;
    } else {
        verifyBtn.disabled = true;
        result.textContent = '';
        result.className = '';
    }
});
verifyBtn.addEventListener('click', function() {
    const isChecked = termsCheckbox.checked;
    
    if (isChecked) {
        result.textContent = '✓ Shartlarga rozisiz. Ro\'yxatdan o\'tish muvaffaqiyatli amalga oshirildi, tabriklaymiz😊.';
        result.className = 'success';
    } else {
        result.textContent = '✗ Shartlarni tasdiqlamadingiz. Iltimos, shartlarni o\'qib, roxsa berib boshqa foydalaning.';
        result.className = 'error';
    }
});
