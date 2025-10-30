"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tarea = void 0;
var Tarea = /** @class */ (function () {
    function Tarea(titulo, descripcion, estado) {
        if (estado === void 0) { estado = "Pendiente"; }
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.estado = estado;
    }
    Tarea.prototype.actualizarEstado = function (nuevoEstado) {
        console.log("Estado actual de la tarea \"".concat(this.titulo, "\" actualizado a: ").concat(nuevoEstado));
        this.estado = nuevoEstado;
    };
    return Tarea;
}());
exports.Tarea = Tarea;
