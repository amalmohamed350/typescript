var directions;
(function (directions) {
    directions["Up"] = "UP";
    directions["Down"] = "DOWN";
    directions["Left"] = "LEFT";
    directions["Right"] = "RIGHT";
})(directions || (directions = {}));
var dir = directions.Up;
console.log(dir); // Output: "UP"
