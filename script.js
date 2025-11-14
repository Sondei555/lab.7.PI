//  Завдання 1
function runT1() {
    let v = document.getElementById('t1_in').value;
    document.getElementById('t1_out').textContent = v.length;
}

//  Завдання 2
function runT2Up() {
    let v = document.getElementById('t2_in').value;
    document.getElementById('t2_out').textContent = v.toUpperCase();
}
function runT2Low() {
    let v = document.getElementById('t2_in').value;
    document.getElementById('t2_out').textContent = v.toLowerCase();
}

//  Завдання 3
function runT3() {
    let s = document.getElementById('t3_in').value;
    let c = document.getElementById('t3_ch').value;
    document.getElementById('t3_out').textContent = s.indexOf(c);
}

//  Завдання 4
function runT4() {
    let s = document.getElementById('t4_in').value;
    let c = document.getElementById('t4_ch').value;
    document.getElementById('t4_out').textContent = s.split(c).length - 1;
}

//  Завдання 5
function runT5() {
    let s = document.getElementById('t5_in').value;
    let r = "";
    for (let i = 0; i < s.length; i += 2) {
        r += (s[i + 1] || "") + s[i];
    }
    document.getElementById('t5_out').textContent = r;
}

//  Завдання 6
function runT6() {
    let s = document.getElementById('t6_in').value.toLowerCase();
    let spam = ["100% безкоштовно", "збільшення продажів", "тільки сьогодні", "не видаляйте"];
    let result = spam.some(w => s.includes(w));
    document.getElementById('t6_out').textContent = result ? "СПАМ" : "OK";
}

//  Завдання 7
function runT7() {
    let s = document.getElementById('t7_in').value;
    let n = parseInt(document.getElementById('t7_num').value);
    if (s.length <= n) {
        document.getElementById('t7_out').textContent = s;
    } else {
        document.getElementById('t7_out').textContent = s.slice(0, n - 3) + "...";
    }
}

//  Завдання 8 
function runT8() {
    let s = document.getElementById('t8_in').value;
    let res = "";

    for (let i = 0; i < s.length; ) {
        let ch = s[i];
        let count = 1;
        while (i + count < s.length && s[i + count] === ch) count++;
        res += count >= 2 ? "?" : ch;
        i += count;
    }

    document.getElementById('t8_out').textContent = res;
}

//  Завдання 9
function runTask9() {
    let s = document.getElementById('input9').value;
    let r = s
        .split(" ")
        .map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
        .join(" ");
    document.getElementById('output9').textContent = r;
}

//  Завдання 10
function runTask10() {
    let str = document.getElementById('input10').value;

    function firstRepeatedSubstring(str) {
        for (let len = 1; len <= str.length; len++) {
            for (let i = 0; i + len <= str.length; i++) {
                let sub = str.substring(i, i + len);
                let rest = str.substring(i + len);
                if (rest.includes(sub)) return sub;
            }
        }
        return "";
    }

    document.getElementById('output10').textContent = firstRepeatedSubstring(str);
}
