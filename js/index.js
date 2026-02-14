let now = new Date();
//----------Task1---------//
function name() {
        let months = [
            "January",
            "February",
            "March",
            "April",
            "May",
            "June",
            "July",
            "August",
            "September",
            "October",
            "November",
            "December"
        ];

    let days = ['Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота', 'Воскресенье'];

    console.log(now.getFullYear() + " "+ months[now.getMonth()] + " "+ days[now.getDay()-1] );
}



//----------Task2---------//

function times() {
    let time = now.getHours()

    if (time>6 && time<12) {
        console.log("Сейчас утро");
    }
    else if(time>12&& time<18) {
        console.log("Сейчас день");
    }
    else if (time>18 && time <=23) {
        console.log("Сейчас вечер");
    }
    else if (time>=0 && time <=5) {
        console.log("Сейчас ночь");
    }
}


//----------Task3---------//
function js_Cool(){
    let string = " JavaScript — это круто! "
    let bin = string.toUpperCase().trim()

    console.log(bin)
}
// ----------Task4---------//
function Dates() {
    const birthDate = new Date(prompt("Введите дату (ГГГГ-ММ-ДД):"));
    const today = new Date();
    
    let age = today.getFullYear() - birthDate.getFullYear();

    if (today < birthDate.getFullYear(),birthDate.getMonth(), birthDate.getDate() ) {
        age--
    }

    console.log(age);
}

    

//----------Task5---------//

function shortName(fullName) {
    let parts = fullName.trim().split(" ");
    let lastName = parts[0];
   let initals = parts.slice(1).map(part =>part[0]+ ".").join(" ");
    // let initials = parts.slice(1).map(part => part[0] + ".").join(" ");
    
    return initals ? `${lastName} ${initals}` : lastName;
}



//----------Task6---------//

function countWords(str)
{
    let label = str.trim().split(" ")
    
    console.log(label.length);
}


const canvas = document.getElementById('Canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Массив с падающими позициями
const drops = [];

// Создаем падающие точки для каждого столбца
for (let i = 0; i < canvas.width / 20; i++) {
    drops[i] = Math.random() * canvas.height; // случайная стартовая позиция
}

function draw() {
    // Чуть-чуть прозрачный черный фон (создает эффект хвоста)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Зеленый цвет для цифр
    ctx.fillStyle = 'gray';
    ctx.font = '20px monospace';

    // Рисуем цифры
    for (let i = 0; i < drops.length; i++) {
        // Случайно выбираем 0 или 1
        const digit = Math.random() > 0.5 ? '0' : '1';
        
        // Рисуем цифру
        ctx.fillText(digit, i * 20, drops[i]);

        // Двигаем вниз
        drops[i] += 20;

        // Если упала слишком низко - начинаем с верха
        if (drops[i] > canvas.height) {
            drops[i] = 0;
        }
    }
}

// Запускаем анимацию
setInterval(draw, 100);