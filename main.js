

import kaplay from "https://unpkg.com/kaplay@3001.0.19/dist/kaplay.mjs";
const k = kaplay({
    scale: 2,
});

loadSprite("flower.png", "SPRITES/flower1.png");
loadSprite("player01.png", "SPRITES/player01.png");
loadBean();
loadSprite("steel", "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEYAAABGCAYAAABxLuKEAAAAAXNSR0IArs4c6QAAAldJREFUeJztnMtRwzAURZ8YGqAC2GdFEzRABxRGBzRABdlksvJkSyqgBLPhGcVI1u999PFd2XJmdO+xLEvKWAY8mud59l3rScYY4yx3FY4CBeWC869gNCioNZybExvK08NBypOqvr6n5diGsxyMCAXlgmMAxoaCWsMxO5Q/2XDut374+fHObkZTL69v3mt3gj6a0iaY0/Ei5aM6DdtiQjc9CKbHVhOTKarF9AQnNkv0o9QDnJQMSX1Mq3BOx0uy9+4739ybmQympVZT4jWrxbQAp9Rj9qNUMxwKb0V9TI1wqDwVd741waH0QvJWqgEOtQey17UmHI66SccxGnC46iQf4EnC4ayLZeQrAYe7DrYpAadxCfCscyWOAFKPKvskkjKIZP8lMrumCCT9xhNbdigJpjEMEF2PyQmoNXAUX6iKDZqz6kYplRW8UOAa5l5qS5u+8DVAAVBe811DqAUKQOBPfW5N5ytM5+tyfnh+VHRzK7UWYwPZKtOSCpgtAOtWpCVxMLGhteGIgkkNq9l6xMCUBNSAIwKGIpg0HHYwlIEk4bCC4QgiBYcNDGcACTgsYCSMc9dBDkayH+CsixSMxmuVq04yMJojVY66ScBoD985PBSDqQEKinIKUQSmJii2KHxlg6kVCqrUXxaY2qGgSnwmg2kFCirXbxKY1qCgcjrlaDCtQrGVkiEKTA9QULFZgmB6goKKybQJpkcoqFC27r8+ydUOxqP9g3RLN1/rA+xbGAA4tjDAk5HheDe9QI0IJ7hNCmrfWOf33PWj0eBEbcWEGgWOb/OuH4vMXG+DxkYHAAAAAElFTkSuQmCC")

const socket = io('http://192.168.1.192:3000');
const otherPlayers={};

const player = add([
    sprite("player01.png"),
    body(),
    pos(center()),
    area(),
    "player"
])
socket.on('connect', () => {
    socket.emit("msg", "Hey would you like to have a cup of Nescoffe?");
});



socket.on("currentPlayers", (players) => {


    for (let id in players) {
        otherPlayers[id] = add([
            rect(32, 32),
            pos(players[id].x, players[id].y),
            color(0, 255, 0),
            area(),
    
        ]);
    }
    

});

socket.on("newPlayers", (p) => {
    otherPlayers[p.id] = add([
        rect(32, 32),
        pos(p.x, p.y),
        color(0, 255, 0),
        area(),

    ]);

});

socket.on("playerMoved", (p) => {
    if (otherPlayers[p.id]) {
        otherPlayers[p.id].pos = vec2(p.x, p.y);
    }
});
socket.on("playerleft", (ig)=>{
    if (otherPlayers[id]) {
        destroy(otherPlayers[id])
        delete otherPlayers[id];
    }
})
/*
for (let i = 0; i < 3; i++) {
    obj.add([
            sprite("flower.png"),
            pos(i+ 32 -12, -38),
            scale(0.5),
            area(),
            "flower"
        ])

}   

/*const obj1 = k.add([
    sprite("steel"),
    pos(100, 100),
    color(0, 255, 0),
    body(),
    area(),
    "player1"
])

for (let i = 0; i < 10; i++) {
    add([
        sprite("steel"),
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
*/



onKeyDown("d", () => {
    player.move(100, 0);
    socket.emit("move",{
    x: player.pos.x,
    y: player.pos.y
})

});

onKeyDown("a", () => {
    player.move(-100, 0);
    socket.emit("move",{
    x: player.pos.x,
    y: player.pos.y
})

});

onKeyDown("w", () => {
    player.move(0, -100);
    socket.emit("move",{
    x: player.pos.x,
    y: player.pos.y
})

});

onKeyDown("s", () => {
    player.move(0, 100);
    socket.emit("move",{
    x: player.pos.x,
    y: player.pos.y
})

});
/*
onKeyDown("right", () => {
    obj1.move(100, 0);
    socket.emit("move",{
    x: obj1.pos.x,
    y: obj1.pos.y
})

});

onKeyDown("left", () => {
    obj1.move(-100, 0);
    socket.emit("move",{
    x: obj1.pos.x,
    y: obj1.pos.y
});
});

onKeyDown("up", () => {
    obj1.move(0, -100);
    socket.emit("move",{
    x: obj1.pos.x,
    y: obj1.pos.y
});
});

onKeyDown("down", () => {
    obj1.move(0, 100);
    socket.emit("move",{
    x: obj1.pos.x,
    y: obj1.pos.y
});
});
*/


let update = () => {
    if (player.pos.x > 630) {
        player.pos.x = 0;
    }

    if (player.pos.x < 0) {
        player.pos.x = 630;
    }

    if (player.pos.y > 630) {
        player.pos.y = 0;
    }

    if (player.pos.y < 0) {
        player.pos.y = 630;
    }
}

/*
let update1 = () => {
        if (obj1.pos.x > 630) {
        obj1.pos.x = 0;
    }

    if (obj1.pos.x < 0) {
        obj1.pos.x = 630;
    }

    if (obj1.pos.y > 630) {
        obj1.pos.y = 0;

    }

    if (obj1.pos.y < 0) {
        obj1.pos.y = 630;
    }
}

on Update(update1);
*/

onUpdate(update);






