let alreadyLogged = false;

function getCaptchaText() {

    const spans = document.querySelectorAll(".preview span");

    if (spans.length === 0) return "";

    let captcha = "";

    spans.forEach(span => {
        captcha += span.textContent.trim();
    });

    return captcha;
}

function autoFillCaptcha() {

    const captchaInput = document.querySelector("#captcha_form");
    const captchaText = getCaptchaText();

    if (captchaInput && captchaInput.value === "" && captchaText !== "") {
        captchaInput.value = captchaText;
    }
}

function tryLogin() {

    if (alreadyLogged) return;

    const userId = document.querySelector("input[type='text']");
    const password = document.querySelector("input[type='password']");
    const captchaInput = document.querySelector("#captcha_form");
    const loginBtn = document.querySelector("#Submit");

    if (!userId || !password || !captchaInput || !loginBtn) return;

    if (
        userId.value.trim() !== "" &&
        password.value.trim() !== "" &&
        captchaInput.value.trim() !== ""
    ) {

        alreadyLogged = true;

        setTimeout(() => {
            loginBtn.click();
        }, 500);
    }
}

setInterval(() => {
    autoFillCaptcha();
    tryLogin();
}, 1000);