import kaplay from "https://unpkg.com/kaplay@4000.0.0-alpha.26/dist/kaplay.mjs";

function areaRect(x1, y1, x2, y2,
    x3, y3, x4, y4) {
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

const k = kaplay({
    scale: 2,
});

loadBean();
loadSprite("steel", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEYAAABGCAYAAABxLuKEAAAAAXNSR0IArs4c6QAAAldJREFUeJztnMtRwzAURZ8YGqAC2GdFEzRABxRGBzRABdlksvJkSyqgBLPhGcVI1u999PFd2XJmdO+xLEvKWAY8mud59l3rScYY4yx3FY4CBeWC869gNCioNZybExvK08NBypOqvr6n5diGsxyMCAXlgmMAxoaCWsMxO5Q/2XDut374+fHObkZTL69v3mt3gj6a0iaY0/Ei5aM6DdtiQjc9CKbHVhOTKarF9AQnNkv0o9QDnJQMSX1Mq3BOx0uy9+4739ybmQympVZT4jWrxbQAp9Rj9qNUMxwKb0V9TI1wqDwVd741waH0QvJWqgEOtQey17UmHI66SccxGnC46iQf4EnC4ayLZeQrAYe7DrYpAadxCfCscyWOAFKPKvskkjKIZP8lMrumCCT9xhNbdigJpjEMEF2PyQmoNXAUX6iKDZqz6kYplRW8UOAa5l5qS5u+8DVAAVBe811DqAUKQOBPfW5N5ytM5+tyfnh+VHRzK7UWYwPZKtOSCpgtAOtWpCVxMLGhteGIgkkNq9l6xMCUBNSAIwKGIpg0HHYwlIEk4bCC4QgiBYcNDGcACTgsYCSMc9dBDkayH+CsixSMxmuVq04yMJojVY66ScBoD985PBSDqQEKinIKUQSmJii2KHxlg6kVCqrUXxaY2qGgSnwmg2kFCirXbxKY1qCgcjrlaDCtQrGVkiEKTA9QULFZgmB6goKKybQJpkcoqFC27r8+ydUOxqP9g3RLN1/rA+xbGAA4tjDAk5HheDe9QI0IJ7hNCmrfWOf33PWj0eBEbcWEGgWOb/OuH4vMXG+DxkYHAAAAAElFTkSuQmCC")



const obj = k.add([
    sprite("bean"),
    body(),
    area(),
    pos(100, 100),
    color(255, 0, 0),
    "player"
])
console.log(checkInside(0, 0, 0, 100, 100, 0, 100, 100, 50, 50));


for (let i = 0; i < 10; i++) {
    let x = rand(0, 500);
    let y = rand(0, 500);
    while (checkInside(0, 0, 0, 100, 100, 0, 100, 100, x, y)) {
        x = rand(0, 500);
        y = rand(0, 500);
    }

    console.log(x, y);
    k.add([
        sprite("steel"),
        pos(x, y),
        body({ isStatic: true }),
        area(),

    ]);
}





k.onKeyDown("d", () => {
    obj.move(100, 0);
});

k.onKeyDown("a", () => {
    obj.move(-100, 0);
});

k.onKeyDown("w", () => {
    obj.move(0, -100);
});

k.onKeyDown("s", () => {
    obj.move(0, 100);
});

k.onKeyDown("right", () => {
    obj.move(100, 0);
});

k.onKeyDown("left", () => {
    obj.move(-100, 0);
});

k.onKeyDown("up", () => {
    obj.move(0, -100);
});

k.onKeyDown("down", () => {
    obj.move(0, 100);
});


k.onKeyDown("left", () => {
    if (k.isKeyDown("a")) {
        obj.move(-200, 0);
    }
});

k.onKeyDown("right", () => {
    if (k.isKeyDown("d")) {
        obj.move(200, 0);
    }
});

k.onKeyDown("up", () => {
    if (k.isKeyDown("w")) {
        obj.move(0, -200);
    }
});

k.onKeyDown("down", () => {
    if (k.isKeyDown("s")) {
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

k.onUpdate(update);


