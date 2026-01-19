function showTypeInput() {
    document.getElementById('typeInputSection').classList.add('show');
    document.querySelector('.donation-type-btn').style.display = 'none';
}

function showCompleteBtn() {
    const textarea = document.getElementById('donationType');
    const completeBtn = document.getElementById('completeBtn');
    if (textarea.value.trim().length > 0) {
        completeBtn.classList.add('show');
    } else {
        completeBtn.classList.remove('show');
    }
}

function showPhoneSection() {
    document.getElementById('typeInputSection').style.display = 'none';
    document.getElementById('phoneSection').classList.add('show');
}

function sendDonation() {
    const type = document.getElementById('donationType').value;
    let phone = document.getElementById('phone').value.trim();
    
    if (!type.trim() || !phone) {
        alert('يرجى كتابة نوع التبرع وإدخال رقم الهاتف');
        return;
    }
    
    document.getElementById('mainTitle').classList.add('hide');
    document.getElementById('phone').style.opacity = '0';
    
    const sendBtn = document.getElementById('sendBtn');
    sendBtn.classList.add('loading');

    phone = "'" + phone;

    const scriptURL = 'https://script.google.com/macros/s/AKfycbzqIlPRyMpOcZha1Uzq17XczJswLm7lti1CyeIm4fTkunMoEASC_5qEZeIpM1IG0Zp1/exec';
    const data = new FormData();
    data.append('type', type);
    data.append('phone', phone);

    fetch(scriptURL, { method: 'POST', body: data })
    .then(() => {
        document.getElementById('phoneSection').style.display = 'none';
        document.getElementById('success').classList.add('show');
    })
    .catch(error => {
        console.error('Error!', error);
        sendBtn.classList.remove('loading');
        document.getElementById('phone').style.opacity = '1';
        alert('حدث خطأ، حاول مرة أخرى');
    });
}