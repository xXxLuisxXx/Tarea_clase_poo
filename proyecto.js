"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Proyecto = void 0;
var Proyecto = /** @class */ (function () {
    function Proyecto(nombre, descripcion) {
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.miembros = [];
        this.tareas = [];
    }
    Proyecto.prototype.agregarMiembro = function (p) {
        this.miembros.push(p);
        console.log("\uD83D\uDC65 Se agreg\u00F3 al miembro: ".concat(p.nombre));
    };
    Proyecto.prototype.agregarTarea = function (t) {
        this.tareas.push(t);
        console.log("Tarea a\u00F1adida: ".concat(t.titulo));
    };
    return Proyecto;
}());
exports.Proyecto = Proyecto;
