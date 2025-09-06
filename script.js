

// Show/hide "other" interest text box
document.addEventListener('DOMContentLoaded', function() {
    var otherCheckbox = document.getElementById('other-interest');
    var otherText = document.getElementById('other-interest-text');
    if (otherCheckbox && otherText) {
        otherCheckbox.addEventListener('change', function() {
            otherText.style.display = this.checked ? 'block' : 'none';
        });
    }
});

document.getElementById('questionnaire').onsubmit = function(e) {
    e.preventDefault();
    // Show "other" interest value if filled
    var otherCheckbox = document.getElementById('other-interest');
    var otherText = document.getElementById('other-interest-text');
    if (otherCheckbox && otherText && otherCheckbox.checked && otherText.value.trim() !== '') {
        var hidden = document.createElement('input');
        hidden.type = 'hidden';
        hidden.name = 'interest_other';
        hidden.value = otherText.value;
        this.appendChild(hidden);
    }
    // Send form data via AJAX to Formspree
    var form = e.target;
    var data = new FormData(form);
    var xhr = new XMLHttpRequest();
    xhr.open('POST', form.action);
    xhr.setRequestHeader('Accept', 'application/json');
    xhr.onload = function() {
        form.style.display = 'none';
        document.getElementById('routine-section').style.display = 'block';
        document.getElementById('routine-result').innerText = 'اطلاعات شما با موفقیت ارسال شد و به ایمیل شما ارسال خواهد شد.';
    };
    xhr.onerror = function() {
        alert('ارسال اطلاعات با خطا مواجه شد. لطفاً دوباره تلاش کنید.');
    };
    xhr.send(data);
};
