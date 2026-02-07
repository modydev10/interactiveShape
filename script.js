// the main div has only 2 classes, one for the shape and one for the event,
// and the color is changed by the dom. before the functionlity was changing it
// using css classes but now it gets changed using the dom.




// const blocker = document.getElementById("blocker");


const shapeSelect = document.getElementById('shapes-select');
const colorsSelect = document.getElementById('colors-select');
const eventsSelect = document.getElementById('events-select');

const mainShape = document.getElementById('main-shape');

const allSelectElements = document.querySelectorAll('select');


function changeColor(color) {
    mainShape.style.cssText = `background: ${color}; color: ${color}`;
}


window.addEventListener('DOMContentLoaded', () => {
    changeColor(mainShape.dataset.color);

    // setTimeout(() => {
    //     blocker.style.display = 'none';
    // }, 2000);
})

allSelectElements.forEach((select) => {
    select.addEventListener('change', (e) => {
        if (select == shapeSelect) {
            
            let currentShape = mainShape.dataset.shape;
            let newShape = select.value;
            mainShape.dataset.shape = newShape;
            mainShape.classList.replace(currentShape, newShape);
            
        } else if (select == colorsSelect) {
            
            let newColor = select.value;
            mainShape.dataset.color = newColor;
            changeColor(newColor);
            
        } else if (select == eventsSelect) {
            let currentEvent = mainShape.dataset.event;
            let newEvent = select.value;

            mainShape.dataset.event = newEvent;

            let currentEventClass = mainShape.classList[1];

            if (newEvent != 'hover-rotate') {
                if (currentEventClass) {
                    mainShape.classList.replace(currentEvent, newEvent);
                } else {
                    mainShape.classList.add(newEvent);
                }
            }
        }
    })
})


mainShape.addEventListener('mouseenter', (e) => {
    
    let currentEvent = mainShape.dataset.event;
    let currentEventClass = mainShape.classList[1];

    if (currentEvent == 'hover-rotate') {
        if (currentEventClass) {
            mainShape.classList.replace(currentEventClass, 'hover-rotate');
        } else {
            mainShape.classList.add('hover-rotate');
        }
    }
})

mainShape.addEventListener('mouseleave', (e) => {
    mainShape.classList.remove('hover-rotate');
})