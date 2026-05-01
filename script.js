// 1. ДІАЛОГ: ЦИКЛИ ТА УМОВИ (Помічник заварювання)
function calculateBrewingTime() {
    let steeps = prompt("Скільки проливів пуеру ви плануєте зробити?", "5");
    let count = parseInt(steeps);
    
    // Умовне розгалуження
    if (isNaN(count) || count <= 0) {
        alert("Помилка: введіть коректне число більше нуля!");
        return;
    }
    
    let schedule = "Розклад заварювання (орієнтовно):\n\n";
    let time = 5; // Початковий час у секундах (нульовий пролив не рахуємо)
    
    // Цикл for
    for (let i = 1; i <= count; i++) {
        schedule += `${i}-й пролив: ${time} секунд\n`;
        time += 5; // Кожен наступний пролив тримаємо на 5 секунд довше
    }
    alert(schedule);
}

// 2. ІНФОРМАЦІЯ ПРО РОЗРОБНИКА 
function showDeveloperInfo(lastName, firstName, position = "Головний чайний майстер та розробник") {
    alert(`Інформація про розробника порталу:\n\nПрізвище: ${lastName}\nІм'я: ${firstName}\nПосада: ${position}`);
}

// 3. ПОРІВНЯННЯ РЯДКІВ

function compareTeas() {
    let tea1 = prompt("Введіть назву першого сорту чаю:", "Шен Пуер");
    let tea2 = prompt("Введіть назву другого сорту чаю:", "Тегуанінь");
    
    if (tea1 && tea2) {
        if (tea1.length > tea2.length) {
            alert(`Назва "${tea1}" довша за "${tea2}".`);
        } else if (tea2.length > tea1.length) {
            alert(`Назва "${tea2}" довша за "${tea1}".`);
        } else {
            alert("Ці назви однакові за довжиною символів.");
        }
    }
}

// 4. BOM: ЗМІНА ФОНУ (document) НА 30 СЕКУНД
function meditationMode() {
    // 1. Змінюємо загальний фон сторінки
    document.body.style.backgroundColor = "#1e2722"; // Ще глибший колір темного пуеру
    document.body.style.color = "#e8dfd5";

    let boxes = document.querySelectorAll(".content-box, .promo-box, .info-block, .tea-card, dl");
    for (let i = 0; i < boxes.length; i++) {
        boxes[i].style.backgroundColor = "#2c3e2e"; // Темно-зелений фон для блоків
        boxes[i].style.color = "#e8dfd5";           // Світлий текст
        boxes[i].style.borderColor = "#4a634e";     // Приглушуємо яскраві рамки
    }

    alert("Режим медитації увімкнено! Справжня чайна гармонія. Кольори повернуться до норми через 30 секунд.");

    setTimeout(function() {

        document.body.style.backgroundColor = "";
        document.body.style.color = "";

        for (let i = 0; i < boxes.length; i++) {
            boxes[i].style.backgroundColor = "";
            boxes[i].style.color = "";
            boxes[i].style.borderColor = "";
        }
    }, 30000);
}

// 5. BOM: ПЕРЕНАПРАВЛЕННЯ (location)
function goToShop() {
    let isAgreed = confirm("Ви будете перенаправлені до магазину ClubPuer. Продовжити?");
    if (isAgreed) {
       location.href = "https://clubpuer.com.ua/?utm_source=google&utm_medium=cpc&utm_campaign=remarketung&utm_content=&utm_term=&gad_source=1&gad_campaignid=23285696623&gbraid=0AAAAAqDPweuiEhqUXcdYAAvkgCY_u5GWl&gclid=CjwKCAjwntHPBhAaEiwA_Xp6RgDJHj7_OjRcsGAyfCP3WCZP6W3v6d7QtSfsUpsaWfsk37VCyZad8RoC1CQQAvD_BwE";
    }
}

// 6. DOM: МАНІПУЛЯЦІЇ З ВУЗЛАМИ

let factsArray = [
    "У давнину спресований пуер використовували як валюту для обміну на коней.",
    "Найдорожчий чай у світі — Да Хун Пао. Його ціна сягає 1 мільйона доларів за кілограм.",
    "Усі види справжнього чаю (зелений, чорний, білий, пуер) роблять з однієї рослини — Камелії китайської.",
    "Чай — другий за популярністю напій у світі після звичайної води."
];
let currentFactIndex = 0; 

function manageFacts() {
    // 1. Пошук елементів 
    let factsArea = document.getElementById("tea-facts-box");
    let list = document.getElementById("facts-list");
    let listItems = document.querySelectorAll("#facts-list li");
    
    // 2. Демонстрація властивостей у консолі
    console.log("innerHTML блоку фактів:", factsArea.innerHTML);
    console.log("outerHTML блоку фактів:", factsArea.outerHTML);
    if(list.firstChild) {
        console.log("nodeValue першого вузла:", list.firstChild.nodeValue);
    }

    // 3. Видалення стартового повідомлення
    let emptyMsg = document.getElementById("empty-fact-msg");
    if (emptyMsg) {
        emptyMsg.remove();
    }

    // 4. Заміна заголовка після першого кліку 
    let oldHeader = document.getElementById("facts-header");
    if (oldHeader) {
        let newHeader = document.createElement("h3");
        newHeader.textContent = "Скарбничка чайних знань 📜";
        newHeader.style.color = "#d2691e";
        oldHeader.replaceWith(newHeader);
    }

    // 5. Вставка закріпленого факту на самий початок 
    if (!document.getElementById("pinned-fact")) {
        let pinned = document.createElement("li");
        pinned.id = "pinned-fact";
        pinned.textContent = "📌 Головний факт: Найстарішому чайному дереву понад 3200 років!"; // textContent
        pinned.style.fontWeight = "bold";
        pinned.style.color = "#556b2f";
        list.prepend(pinned);
    }

    // 6. Створення та додавання нового факту з масиву 
    if (currentFactIndex < factsArray.length) {
        let newFact = document.createElement("li");
        let factText = document.createTextNode("☕ БУУУУУМ!!! " + factsArray[currentFactIndex]);
        
        newFact.append(factText);
        list.append(newFact);    

        currentFactIndex++; // Збільшуємо лічильник для наступного кліку
    } else {
        alert("На сьогодні цікаві факти закінчилися! Ви справжній чайний експерт.");
    }

    // 7. Додавання декоративної лінії після всього блоку (after)
    if (!document.getElementById("fact-divider")) {
        let divider = document.createElement("hr");
        divider.id = "fact-divider";
        factsArea.after(divider);
    }
}