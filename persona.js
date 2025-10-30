"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Persona = void 0;
var Persona = /** @class */ (function () {
    function Persona(nombre, correo) {
        this.nombre = nombre;
        this.correo = correo;
        this.id = ++Persona.contadorId;
    }
    Persona.prototype.getId = function () {
        return this.id;
    };
    Persona.prototype.notificar = function (mensaje) {
        console.log("Notificaci\u00F3n para ".concat(this.nombre, ": ").concat(mensaje));
    };
    Persona.contadorId = 0;
    return Persona;
}());
exports.Persona = Persona;
