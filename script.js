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
// (onclick="showSecret1()")
function showSecret1() {
    alert("Секрет №1: Найкраща вода для пуеру — джерельна вода, нагріта до 95°C.");
}

// (element.onclick)
let btnSecret2 = document.getElementById("btn-secret-2");

if (btnSecret2) {
    btnSecret2.onclick = function() {
    alert("Секрет №2: Ніколи не пийте чай на порожній шлунок, це може нашкодити енергії Ци.");
    }
};

let btnRitual = document.getElementById("btn-ritual");

if (btnRitual) {
    function actionOne() {
        alert("Дія 1: Вода закипіла. Готуємо посуд.");
    }
    
    function actionTwo() {
        btnRitual.style.backgroundColor = "green";
        btnRitual.textContent = "Ритуал у процесі...";
    }

    btnRitual.addEventListener("click", actionOne);
    btnRitual.addEventListener("click", actionTwo);
}

let btnSecretObj = document.getElementById("btn-secret-obj");

if (btnSecretObj) {
    // Створюємо об'єкт
    let secretMessageObject = {
        handleEvent: function(event) {
            let clickedElement = event.currentTarget.tagName; 
            
            alert(`Спрацювало на : ${clickedElement}.\nМудрість: Не заварюй пуер окропом, дай воді "подихати".`);
            
            btnSecretObj.removeEventListener("click", this);
            
            btnSecretObj.style.backgroundColor = "gray";
            btnSecretObj.textContent = "Послання прочитано";
            btnSecretObj.style.cursor = "default";
        }
    };

    btnSecretObj.addEventListener("click", secretMessageObject);
}

let ceremonyList = document.getElementById("ceremony-list");

if (ceremonyList) {
    ceremonyList.addEventListener("click", function(event) {
        
       
        let target = event.target;
        
       
        if (target.tagName === 'LI') {
            
            // Робимо перемикач: якщо вже підсвічено - знімаємо, якщо ні - фарбуємо
            if (target.style.backgroundColor === "rgb(210, 105, 30)") { // Це колір #d2691e
                target.style.backgroundColor = "";
                target.style.color = "black";
            } else {
                target.style.backgroundColor = "#d2691e"; // Теплий чайний колір
                target.style.color = "white";
            }
        }
    });
}

let gaiwanMenu = document.getElementById("gaiwan-menu");
let gaiwanStatus = document.getElementById("gaiwan-status");

if (gaiwanMenu) {
    let actions = {
        heat: function() {
            gaiwanStatus.innerHTML = "<strong> Статус:</strong> Посуд прогріто окропом. Можна засипати пуер.";
        },
        wash: function() {
            gaiwanStatus.innerHTML = "<strong> Статус:</strong> Нульовий пролив. Лист промито від пилу, він починає розкриватися.";
        },
        brew: function() {
            gaiwanStatus.innerHTML = "<strong> Статус:</strong> Чай заварюється... Зачекайте кілька секунд.";
        },
        pour: function() {
            gaiwanStatus.innerHTML = "<strong> Статус:</strong> Настій розлито по піалах. Приємного чаювання!";
        }
    };

    gaiwanMenu.addEventListener("click", function(event) {

        let actionName = event.target.dataset.action;
        
        if (actionName) {
            actions[actionName]();
        }
    });
}

// ==========================================
// ЛАБОРАТОРНА 8: ПОДІЇ МИШІ (mouseover / mouseout)
// ==========================================

let shelfContainer = document.getElementById("shelf-container");
let itemDescription = document.getElementById("item-description");

if (shelfContainer) {
    // 1. Коли мишка ЗАХОДИТЬ (mouseover)
    shelfContainer.addEventListener("mouseover", function(event) {
        let target = event.target;
        let related = event.relatedTarget; // Вимога лаби

        if (target.classList.contains("tea-item")) {
            // Змінюємо стиль на "Темний пуер"
            target.style.backgroundColor = "#5d4037";
            target.style.color = "#ffe082"; // Золотистий текст
            target.style.transform = "translateY(-5px)";

            // Виводимо опис
            itemDescription.innerHTML = `<strong>${target.dataset.name}:</strong> ${target.dataset.description}`;

            // Ховаємо relatedTarget у консоль для викладача
            let from = related ? (related.dataset?.name || related.tagName) : "поза полицею";
            console.log(`[Mouseover] Ми зайшли на: ${target.dataset.name}. Мишка прийшла з: ${from}`);
        }
    });

    // 2. Коли мишка ВИХОДИТЬ (mouseout)
    shelfContainer.addEventListener("mouseout", function(event) {
        let target = event.target;
        let related = event.relatedTarget; // Вимога лаби

        if (target.classList.contains("tea-item")) {
            // Повертаємо стиль "Глини"
            target.style.backgroundColor = "#d7ccc8";
            target.style.color = "#3e2723";
            target.style.transform = "translateY(0)";

            // Очищуємо опис
            itemDescription.innerText = "Наведіть на предмет, щоб прочитати опис...";

            // Ховаємо relatedTarget у консоль для викладача
            let to = related ? (related.dataset?.name || related.tagName) : "поза полицю";
            console.log(`[Mouseout] Ми покинули: ${target.dataset.name}. Мишка пішла на: ${to}`);
        }
    });
}
// ==========================================
// ЛАБОРАТОРНА 8: Drag-and-Drop (Сортування чаю)
// ==========================================

let teas = document.querySelectorAll(".draggable-tea");
let dragContainer = document.getElementById("drag-container");

if (teas.length > 0 && dragContainer) {
    
    teas.forEach(function(teaItem) {
        
        // 1. MOUSEDOWN
        teaItem.addEventListener("mousedown", function(event) {
            event.preventDefault(); 
            
            // Вбиваємо властивість bottom, щоб уникнути розтягування плашки
            teaItem.style.bottom = "auto";
            
            // Піднімаємо поточний елемент над іншими
            teas.forEach(t => t.style.zIndex = 10);
            teaItem.style.zIndex = 1000;
            teaItem.style.cursor = "grabbing";

            // Математика зміщення
            let rect = teaItem.getBoundingClientRect();
            let shiftX = event.clientX - rect.left;
            let shiftY = event.clientY - rect.top;

            // 2. MOUSEMOVE
            function onMouseMove(event) {
                let containerRect = dragContainer.getBoundingClientRect();
                let newLeft = event.clientX - containerRect.left - shiftX;
                let newTop = event.clientY - containerRect.top - shiftY;

                teaItem.style.left = newLeft + "px";
                teaItem.style.top = newTop + "px";
            }

            document.addEventListener("mousemove", onMouseMove);

            // 3. MOUSEUP
            document.addEventListener("mouseup", function onMouseUp() {
                teaItem.style.cursor = "grab";
                
                // Просто відчіпляємо події, без зайвих повідомлень
                document.removeEventListener("mousemove", onMouseMove);
                document.removeEventListener("mouseup", onMouseUp);
            });
        });

        // Блокуємо рідний механізм браузера
        teaItem.ondragstart = function() {
            return false;
        };
    });
}