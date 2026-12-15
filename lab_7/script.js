// ЗАВДАННЯ 1
// Площа трикутника за формулою Герона

    const $ = (id) => document.getElementById(id);

    function parseSide(text) {
        const t = text.trim().replace(',', '.');
        return /^\d*\.?\d+$/.test(t) ? Number(t) : NaN;
    }

    function fmt(x) {
        return x.toLocaleString('uk-UA', {
            maximumFractionDigits: 4,
            useGrouping: false
        });
    }

    function showError(msg) {
        $('error').textContent = msg;
        $('error').hidden = false;
        $('result').hidden = true;
    }

    function render(a, b, c) {
        const p = (a + b + c) / 2;
        const pa = p - a;
        const pb = p - b;
        const pc = p - c;

        const product = p * pa * pb * pc;
        const area = Math.sqrt(product);

        $('answer').textContent =
            `Відповідь: S = ${fmt(area)} (квадратних одиниць)`;

        $('result').hidden = false;
    }

    $('form').addEventListener('submit', (e) => {
        e.preventDefault();

        $('error').hidden = true;

        const a = parseSide($('a').value);
        const b = parseSide($('b').value);
        const c = parseSide($('c').value);

        const wrong = [
            ['a', a],
            ['b', b],
            ['c', c]
        ].filter(([, v]) => !(v > 0)).map(([n]) => n);

        if (wrong.length) {
            return showError(
                `Перевір сторону ${wrong.join(', ')}: потрібне число більше нуля.`
            );
        }

        if (a + b <= c || a + c <= b || b + c <= a) {
            return showError('Такого трикутника не існує. Перевір довжини сторін.');
        }

        render(a, b, c);
    });

// ЗАВДАННЯ 2
// Площа за двома сторонами і кутом

    $('form2').addEventListener('submit', (e) => {
        e.preventDefault();

        const a = Number($('a2').value);
        const b = Number($('b2').value);
        const angle = Number($('angle2').value);

        if (
            $('a2').value.trim() === '' ||
            $('b2').value.trim() === '' ||
            $('angle2').value.trim() === '' ||
            a <= 0 || b <= 0 ||
            angle <= 0 || angle >= 180
        ) {
            $('result2').textContent =
                'Введи додатні сторони та кут від 0 до 180 градусів.';
            return;
        }

        const radians = angle * Math.PI / 180;
        const area = (a * b * Math.sin(radians)) / 2; //градуси в радіани

        $('result2').textContent =
            `Площа трикутника: ${fmt(area)}`;
    });

// ЗАВДАННЯ 3
// Площа за основою і висотою

    $('form3').addEventListener('submit', (e) => {
        e.preventDefault();

        const a = Number($('base3').value);
        const h = Number($('height3').value);

        if (
            $('base3').value.trim() === '' ||
            $('height3').value.trim() === '' ||
            !Number.isFinite(a) || !Number.isFinite(h) || // чи є значення звичайним скінченним числом
            a <= 0 || h <= 0
        ) {
            $('result3').textContent =
                'Введи додатні значення основи та висоти.';
            return;
        }

        const area = (a * h) / 2;

        $('result3').textContent =
            `Площа трикутника: ${fmt(area)}`;
    });

// ЗАВДАННЯ 4
// Площа за стороною і висотою

    $('form4').addEventListener('submit', (e) => {
        e.preventDefault();

        const a = Number($('side4').value);
        const h = Number($('height4').value);

        if (
            $('side4').value.trim() === '' ||
            $('height4').value.trim() === '' ||
            !Number.isFinite(a) || !Number.isFinite(h) ||
            a <= 0 || h <= 0
        ) {
            $('result4').textContent =
                'Введи додатні значення сторони та висоти.';
            return;
        }

        const area = (a * h) / 2;

        $('result4').textContent =
            `Площа трикутника: ${fmt(area)}`;
    });

// ЗАВДАННЯ 5
// Площа за трьома сторонами і радіусом

    $('form5').addEventListener('submit', (e) => {
        e.preventDefault();

        const a = Number($('a5').value);
        const b = Number($('b5').value);
        const c = Number($('c5').value);
        const r = Number($('r5').value);

        if (
            ['a5', 'b5', 'c5', 'r5'].some(id => $(id).value.trim() === '') ||
            ![a, b, c, r].every(Number.isFinite) ||
            a <= 0 || b <= 0 || c <= 0 || r <= 0
        ) {
            $('result5').textContent =
                'Усі значення повинні бути додатними числами.';
            return;
        }

        if (a + b <= c || a + c <= b || b + c <= a) {
            $('result5').textContent =
                'Трикутник із такими сторонами не існує.';
            return;
        }

        const area = (a * b * c) / (4 * r);
        const p = (a + b + c) / 2;
        const actualArea = Math.sqrt(
            p * (p - a) * (p - b) * (p - c)
        );

        const actualRadius = (a * b * c) / (4 * actualArea);

        if (Math.abs(actualRadius - r) > 0.0001 * Math.max(1, r)) {
            $('result5').textContent =
                'Заданий радіус не відповідає цим сторонам трикутника.';
            return;
        }

        $('result5').textContent =
            `Площа трикутника: ${fmt(area)}`;
    });

// ЗАВДАННЯ 6
// Перевірка числа на паліндром

    $('form6').addEventListener('submit', (e) => {
        e.preventDefault();

        const number = $('number6').value.trim();

        if (!/^\d+$/.test(number)) {
            $('result6').textContent =
                'Введи ціле невід’ємне число.';
            return;
        }

        const reversed = number.split('').reverse().join('');

        if (number === reversed) {
            $('result6').textContent =
                'Це число є паліндромом!';
        } else {
            $('result6').textContent =
                'Це число не є паліндромом.';
        }
    });

// ЗАВДАННЯ 7
// Перевірка анаграм

    $('form7').addEventListener('submit', (e) => {
        e.preventDefault();

        const word1 = $('word1').value.toLowerCase().trim();
        const word2 = $('word2').value.toLowerCase().trim();

        if (!word1 || !word2) {
            $('result7').textContent =
                'Введи обидва слова.';
            return;
        }

        const letters1 = Array.from(word1).sort().join('');
        const letters2 = Array.from(word2).sort().join('');

        if (letters1 === letters2) {
            $('result7').textContent = 'Анаграмa!';
        } else {
            $('result7').textContent = 'Не анаграма.';
        }
    });

// ЗАВДАННЯ 8
// Пошук числа Фібоначчі за номером

    $('form8').addEventListener('submit', (e) => {
        e.preventDefault();

        const position = Number($('position8').value);

        if (
            $('position8').value.trim() === '' ||
            !Number.isInteger(position) ||
            position < 1 ||
            position > 10000
        ) {
            $('result8').textContent =
                'Введи цілий порядковий номер від 1 до 10000.';
            return;
        }

        let first = 1n;
        let second = 1n;

        for (let i = 3; i <= position; i++) {
            const next = first + second;
            first = second;
            second = next;
        }

        const answer = position === 1 || position === 2
            ? 1n
            : second;

        $('result8').textContent =
            `${position}-е число Фібоначчі: ${answer.toString()}`;
    });

// ЗАВДАННЯ 9
// Перевірка належності числа Фібоначчі

    $('form9').addEventListener('submit', (e) => {
        e.preventDefault();

        const input = $('number9').value.trim();

        if (!/^\d+$/.test(input) || BigInt(input) < 1n) {
            $('result9').textContent =
                'Введи ціле додатне число.';
            return;
        }

        const number = BigInt(input);

        let first = 1n;
        let second = 1n;

        while (second < number) {
            const next = first + second;
            first = second;
            second = next;
        }

        if (number === first || number === second) {
            $('result9').textContent =
                `${number} належить до послідовності Фібоначчі!`;
        } else {
            $('result9').textContent =
                `${number} не належить до послідовності Фібоначчі.`;
        }
    });