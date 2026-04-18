

import kaplay from "https://unpkg.com/kaplay@3001.0.19/dist/kaplay.mjs";
const k = kaplay({
    scale: 2,
});



loadBean();
//loadSprite("steel", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEYAAABGCAYAAABxLuKEAAAAAXNSR0IArs4c6QAAAldJREFUeJztnMtRwzAURZ8YGqAC2GdFEzRABxRGBzRABdlksvJkSyqgBLPhGcVI1u999PFd2XJmdO+xLEvKWAY8mud59l3rScYY4yx3FY4CBeWC869gNCioNZybExvK08NBypOqvr6n5diGsxyMCAXlgmMAxoaCWsMxO5Q/2XDut374+fHObkZTL69v3mt3gj6a0iaY0/Ei5aM6DdtiQjc9CKbHVhOTKarF9AQnNkv0o9QDnJQMSX1Mq3BOx0uy9+4739ybmQympVZT4jWrxbQAp9Rj9qNUMxwKb0V9TI1wqDwVd741waH0QvJWqgEOtQey17UmHI66SccxGnC46iQf4EnC4ayLZeQrAYe7DrYpAadxCfCscyWOAFKPKvskkjKIZP8lMrumCCT9xhNbdigJpjEMEF2PyQmoNXAUX6iKDZqz6kYplRW8UOAa5l5qS5u+8DVAAVBe811DqAUKQOBPfW5N5ytM5+tyfnh+VHRzK7UWYwPZKtOSCpgtAOtWpCVxMLGhteGIgkkNq9l6xMCUBNSAIwKGIpg0HHYwlIEk4bCC4QgiBYcNDGcACTgsYCSMc9dBDkayH+CsixSMxmuVq04yMJojVY66ScBoD985PBSDqQEKinIKUQSmJii2KHxlg6kVCqrUXxaY2qGgSnwmg2kFCirXbxKY1qCgcjrlaDCtQrGVkiEKTA9QULFZgmB6goKKybQJpkcoqFC27r8+ydUOxqP9g3RLN1/rA+xbGAA4tjDAk5HheDe9QI0IJ7hNCmrfWOf33PWj0eBEbcWEGgWOb/OuH4vMXG+DxkYHAAAAAElFTkSuQmCC")

const obj = k.add([
    body(),
    area(),
    color(255, 0, 0),
    "player"
])


for (let i = 0; i < 10; i++) {
    add([
        pos(rand(0, 500), rand(0, 500)),
        body({ isStatic: true }),
        area(),
    ]);
}

const steel = add([
    sprite("steel"),
    pos(100, 200),
    body({ isStatic: true }),
    area(),
    "steel"
])




onKeyDown("d", () => {
    obj.move(100, 0);
});

onKeyDown("a", () => {
    obj.move(-100, 0);
});

onKeyDown("w", () => {
    obj.move(0, -100);
});

onKeyDown("s", () => {
    obj.move(0, 100);
});

onKeyDown("right", () => {
    obj.move(100, 0);
});

onKeyDown("left", () => {
    obj.move(-100, 0);
});

onKeyDown("up", () => {
    obj.move(0, -100);
});

onKeyDown("down", () => {
    obj.move(0, 100);
});


onKeyDown("left", () => {
    if (isKeyDown("a")) {
        obj.move(-200, 0);
    }
});

onKeyDown("right", () => {
    if (isKeyDown("d")) {
        obj.move(200, 0);
    }
});

onKeyDown("up", () => {
    if (isKeyDown("w")) {
        obj.move(0, -200);
    }
});

onKeyDown("down", () => {
    if (isKeyDown("s")) {
        obj.move(0, 200);
    }
});


let update = () => {
    if (obj.pos.x > 630) {
        obj.pos.x = 0;
    }

    if (obj.pos.x < 0) {
        obj.pos.x = 630;
    }

    if (obj.pos.y > 630) {
        obj.pos.y = 0;

    }

    if (obj.pos.y < 0) {
        obj.pos.y = 630;
    }
}

onUpdate(update);


function areaRect(x1, y1, x2, y2,
    x3, y3) {
    return Math.abs((x1 * (y2 - y3) + x2 * (y3 - y1) +
        x3 * (y1 - y2)) / 2.0);
}

function checkInside(x1, y1, x2, y2, x3, y3, x4, y4, x, y) {
    let A = areaRect(x1, y1, x2, y2, x3, y3) +
        areaRect(x1, y1, x4, y4, x3, y3);
    let A1 = areaRect(x, y, x1, y1, x2, y2);
    let A2 = areaRect(x, y, x2, y2, x3, y3);
    let A3 = areaRect(x, y, x3, y3, x1, y1);
    let A4 = areaRect(x, y, x1, y1, x4, y4);
    return (A == A1 + A2 + A3 + A4);
}

for (let i = 0; i < 10; i++) {
    let x = rand(500)
    let y = rand(500)
    while (check(0, 0, 10, 100, 100, 100, 100, x, y)) {
        x = rand(500);
        y = rand(500);
    }
}






