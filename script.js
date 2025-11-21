/* انتقال خودکار از صفحه اول به صفحه دوم */
if (document.body.id === "page1") {
    setTimeout(() => {
        window.location.href = "page2.html";
    }, 5000);
}

/* ====== صفحه ۲ — ورود نام و پروفایل ====== */

const nameInput = document.getElementById("name");
const familyInput = document.getElementById("family");
const saveBtn = document.getElementById("saveInfo");
const profileImgInput = document.getElementById("profileImgInput");
const profilePreview = document.getElementById("profilePreview");

if (saveBtn) {
    saveBtn.addEventListener("click", () => {
        if (!nameInput.value.trim() || !familyInput.value.trim()) {
            alert("لطفاً نام و نام خانوادگی را کامل وارد کنید.");
            return;
        }

        localStorage.setItem("name", nameInput.value.trim());
        localStorage.setItem("family", familyInput.value.trim());

        window.location.href = "page3.html";
    });
}

if (profileImgInput) {
    profileImgInput.addEventListener("change", function () {
        const file = this.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function (e) {
            localStorage.setItem("profileImage", e.target.result);
            profilePreview.src = e.target.result;
        };
        reader.readAsDataURL(file);
    });
}

/* نمایش عکس پروفایل در تمام صفحات */
function loadProfile() {
    const img = document.getElementById("smallProfile");
    const saved = localStorage.getItem("profileImage");

    if (img && saved) img.src = saved;

    const n = localStorage.getItem("name");
    const f = localStorage.getItem("family");

    const initials = document.getElementById("initialCircle");
    if (initials && (!saved)) {
        initials.innerText = (n ? n[0] : "") + (f ? f[0] : "");
    }
}
loadProfile();

/* پانل پروفایل */
function toggleProfileMenu() {
    const menu = document.getElementById("profileMenu");
    if (menu) menu.classList.toggle("hidden");
}

/* ====== صفحه ۳ — دریافت مجموعه A ====== */

function showInputA() {
    const type = document.getElementById("setAType").value;

    document.getElementById("A-write").classList.add("hidden");
    document.getElementById("A-symbolic").classList.add("hidden");
    document.getElementById("A-known").classList.add("hidden");

    if (type === "write") document.getElementById("A-write").classList.remove("hidden");
    if (type === "symbolic") document.getElementById("A-symbolic").classList.remove("hidden");
    if (type === "known") document.getElementById("A-known").classList.remove("hidden");
}

/* بررسی امکان رسم نمودار ون */
function canDrawVenn(setType, data) {
    if (setType === "known") {
        return !(data === "N" || data === "W" || data === "Z" || data === "Q" || data === "I" || data === "R");
    }
    return true;
}

/* نمایش محور برای N,W,Z */
function drawAxis(setType, knownSet) {
    const canvas = document.getElementById("axisCanvas");
    const ctx = canvas.getContext("2d");

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!["N", "W", "Z"].includes(knownSet)) return;

    ctx.beginPath();
    ctx.moveTo(20, 100);
    ctx.lineTo(380, 100);
    ctx.stroke();

    let start = knownSet === "Z" ? -2 : 1;

    for (let i = 0; i < 5; i++) {
        const x = 40 + i * 60;
        ctx.beginPath();
        ctx.arc(x, 100, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillText(start + i, x - 3, 90);
    }
}

/* ====== صفحه ۴ — دریافت مجموعه B و عملیات ====== */

function showInputB() {
    const type = document.getElementById("setBType").value;

    document.getElementById("B-write").classList.add("hidden");
    document.getElementById("B-symbolic").classList.add("hidden");
    document.getElementById("B-known").classList.add("hidden");

    if (type === "write") document.getElementById("B-write").classList.remove("hidden");
    if (type === "symbolic") document.getElementById("B-symbolic").classList.remove("hidden");
    if (type === "known") document.getElementById("B-known").classList.remove("hidden");
}

/* عملیات روی دو مجموعه */
function performOperation() {
    const op = document.getElementById("operationSelect").value;
    const resultBox = document.getElementById("operationResult");

    let A = parseSet(localStorage.getItem("setA"));
    let B = parseSet(localStorage.getItem("setB"));

    let result = [];

    if (op === "union") result = [...new Set([...A, ...B])];
    if (op === "intersection") result = A.filter(x => B.includes(x));
    if (op === "minus") result = A.filter(x => !B.includes(x));

    resultBox.innerHTML = `{ ${result.join(" , ")} }`;
}

/* تبدیل رشته به مجموعه */
function parseSet(str) {
    if (!str) return [];
    return str.split(",").map(x => x.trim()).filter(x => x !== "");
}

/* ====== صفحه ۵ — نظرسنجی ====== */

function saveComment() {
    const txt = document.getElementById("commentInput").value.trim();
    if (!txt) return;

    let list = JSON.parse(localStorage.getItem("comments") || "[]");
    list.push(txt);
    localStorage.setItem("comments", JSON.stringify(list));

    document.getElementById("commentInput").value = "";
    alert("نظر شما با موفقیت ثبت شد.");
}

function loadComments() {
    const box = document.getElementById("allComments");
    let list = JSON.parse(localStorage.getItem("comments") || "[]");

    box.innerHTML = "";
    list.forEach(c => {
        const div = document.createElement("div");
        div.className = "comment";
        div.innerText = c;
        box.appendChild(div);
    });
}
