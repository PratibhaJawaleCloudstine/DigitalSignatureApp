sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("digitalsignaturensp.digitalsignatureapp.controller.View1", {
           onAfterRendering: function () {
            const oContainer = this.byId("signatureContainer").getDomRef();

            // Create canvas dynamically
            this._canvas = document.createElement("canvas");
            this._canvas.width = 400;
            this._canvas.height = 200;
            this._canvas.style.border = "1px solid #ccc";
            this._canvas.style.touchAction = "none";

            oContainer.appendChild(this._canvas);

            this._ctx = this._canvas.getContext("2d");
            this._drawing = false;

            this._canvas.addEventListener("mousedown", this._startDraw.bind(this));
            this._canvas.addEventListener("mousemove", this._draw.bind(this));
            this._canvas.addEventListener("mouseup", this._stopDraw.bind(this));
            this._canvas.addEventListener("mouseleave", this._stopDraw.bind(this));
        },

        _startDraw: function (e) {
            this._drawing = true;
            this._ctx.beginPath();
            this._ctx.moveTo(e.offsetX, e.offsetY);
        },

        _draw: function (e) {
            if (!this._drawing) { return; }
            this._ctx.lineTo(e.offsetX, e.offsetY);
            this._ctx.stroke();
        },

        _stopDraw: function () {
            this._drawing = false;
        },

        onClear: function () {
            this._ctx.clearRect(0, 0, this._canvas.width, this._canvas.height);
        },

       onDownload: function () {
    // Create temp canvas
    const tempCanvas = document.createElement("canvas");
    tempCanvas.width = this._canvas.width;
    tempCanvas.height = this._canvas.height;

    const tempCtx = tempCanvas.getContext("2d");

    // Fill white background
    tempCtx.fillStyle = "#FFFFFF";
    tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);

    // Draw original signature on top
    tempCtx.drawImage(this._canvas, 0, 0);

    // Download JPEG
    const link = document.createElement("a");
    link.download = "signature.jpeg";
    link.href = tempCanvas.toDataURL("image/jpeg", 1.0);
    link.click();
}

    });
});