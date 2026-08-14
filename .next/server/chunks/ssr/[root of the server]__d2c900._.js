module.exports = {

"[externals]/next/dist/compiled/next-server/app-page.runtime.dev.js [external] (next/dist/compiled/next-server/app-page.runtime.dev.js, cjs)": (function(__turbopack_context__) {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, m: module, e: exports, t: __turbopack_require_real__ } = __turbopack_context__;
{
const mod = __turbopack_external_require__("next/dist/compiled/next-server/app-page.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, m: module, e: exports, t: __turbopack_require_real__ } = __turbopack_context__;
{
const mod = __turbopack_external_require__("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, m: module, e: exports, t: __turbopack_require_real__ } = __turbopack_context__;
{
const mod = __turbopack_external_require__("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)": (function(__turbopack_context__) {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, m: module, e: exports, t: __turbopack_require_real__ } = __turbopack_context__;
{
const mod = __turbopack_external_require__("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}}),
"[project]/app/roomplanner/functions/displayDimension.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "displayDimensions": (()=>displayDimensions)
});
const displayDimensions = (roomRect, setDimensions)=>{
    const roomWidth = Math.round(roomRect.width * roomRect.scaleX);
    const roomHeight = Math.round(roomRect.height * roomRect.scaleY);
    const pixelsPerBox = 50;
    const metersPerBox = 0.5;
    const widthInMeters = roomWidth / pixelsPerBox * metersPerBox;
    const heightInMeters = roomHeight / pixelsPerBox * metersPerBox;
    setDimensions({
        width: widthInMeters,
        height: heightInMeters
    });
};
}}),
"[project]/app/roomplanner/functions/zoom.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "handleZoom": (()=>handleZoom)
});
const handleZoom = (canvasInstance, increase)=>{
    if (!canvasInstance) return;
    let currentZoom = canvasInstance.getZoom();
    currentZoom *= increase ? 1.1 : 0.9;
    if (currentZoom > 3) currentZoom = 3; // Maximum zoom level
    if (currentZoom < 0.1) currentZoom = 0.1; // Minimum zoom level
    canvasInstance.setZoom(currentZoom);
};
}}),
"[project]/app/roomplanner/functions/addGrid.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "addGrid": (()=>addGrid)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/fabric/dist/index.min.mjs [app-ssr] (ecmascript)");
;
const addGrid = (canvas, gridSpacing = 50, gridColor = "black", gridOpacity = 0.3)=>{
    const canvasWidth = 10000;
    const canvasHeight = 100000;
    // Clear previous grid lines
    const existingGridLines = canvas.getObjects("line");
    canvas.remove(...existingGridLines);
    const gridLines = [];
    // Set the grid color with opacity
    const gridLineOptions = {
        stroke: gridColor,
        strokeWidth: 1,
        selectable: false,
        opacity: gridOpacity
    };
    // Create vertical grid lines
    for(let x = 0; x <= canvasWidth; x += gridSpacing){
        const line = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Line([
            x,
            0,
            x,
            canvasHeight
        ], gridLineOptions);
        gridLines.push(line);
    }
    // Create horizontal grid lines
    for(let y = 0; y <= canvasHeight; y += gridSpacing){
        const line = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Line([
            0,
            y,
            canvasWidth,
            y
        ], gridLineOptions);
        gridLines.push(line);
    }
    // Add all the grid lines to the canvas
    canvas.add(...gridLines);
    canvas.renderAll(); // Re-render the canvas to display the grid
};
}}),
"[project]/app/roomplanner/functions/generateRoom.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "createRoom": (()=>createRoom)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/fabric/dist/index.min.mjs [app-ssr] (ecmascript)");
;
const roomIdCounter = 1; // You may want to track this globally or pass it as a parameter
const rooms = []; // Array to store room data
const createRoom = (canvas, width, height, scaling, roomId)=>{
    if (!canvas) return false;
    const roomIdString = `Room-${roomId}`;
    // Calculate initial room dimensions based on scaling factor in pixels
    const roomWidthPx = width * 100 / scaling;
    const roomHeightPx = height * 100 / scaling;
    // Create a rectangle representing the room
    const roomRect = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Rect({
        width: roomWidthPx,
        height: roomHeightPx,
        fill: null,
        stroke: "#808080",
        strokeWidth: 7,
        transparentCorners: false,
        cornerSize: 17,
        cornerStyle: "circle",
        cornerColor: "white",
        cornerStrokeColor: "#808080",
        hasBorders: true,
        lockMovementX: false,
        lockMovementY: false,
        selectable: true,
        evented: true,
        id: roomIdString
    });
    // Create the roomId label with "Room {ID}" format
    const roomIdLabel = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Textbox(`Room #${roomId}`, {
        fontSize: 22,
        fill: "#000000",
        left: roomRect.left + roomRect.getScaledWidth() / 2,
        top: roomRect.top - 20,
        width: 100,
        editable: false,
        textAlign: "center",
        selectable: false,
        id: `${roomIdString}`,
        zIndex: "1000"
    });
    // Create width and height labels
    const widthLabel = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Textbox("", {
        fontSize: 18,
        fill: "#000000",
        left: roomRect.left + roomRect.getScaledWidth() / 2,
        top: roomRect.top + roomRect.getScaledHeight() + 10,
        width: 100,
        editable: false,
        textAlign: "center",
        selectable: false,
        id: `${roomIdString}-widthLabel`
    });
    const heightLabel = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Textbox("", {
        fontSize: 18,
        fill: "#000000",
        left: roomRect.left - 30,
        top: roomRect.top + roomRect.getScaledHeight() / 2,
        width: 100,
        editable: false,
        textAlign: "center",
        selectable: false,
        id: `${roomIdString}-heightLabel`
    });
    // Function to update the labels when the room is modified
    const updateLabels = ()=>{
        // Calculate the current width and height in pixels
        const roomWidth = Math.round(roomRect.width * roomRect.scaleX);
        const roomHeight = Math.round(roomRect.height * roomRect.scaleY);
        // Convert pixel dimensions to meters
        const pixelsPerBox = 50;
        const metersPerBox = 0.5;
        const widthInMeters = roomWidth / pixelsPerBox * metersPerBox;
        const heightInMeters = roomHeight / pixelsPerBox * metersPerBox;
        // Update width label text and position it on the bottom border
        widthLabel.set({
            text: `${widthInMeters.toFixed(2)} m`,
            left: roomRect.left + roomRect.getScaledWidth() / 2,
            top: roomRect.top + roomRect.getScaledHeight() + 10
        });
        // Update roomId label text and position
        roomIdLabel.set({
            text: `Room ${roomId}`,
            left: roomRect.left + roomRect.getScaledWidth() / 5,
            top: roomRect.top - 80
        });
        // Update height label text and position it on the left border
        heightLabel.set({
            text: `${heightInMeters.toFixed(2)} m`,
            left: roomRect.left - 30,
            top: roomRect.top + roomRect.getScaledHeight() / 2
        });
        // Re-render the canvas to update the labels
        canvas.renderAll();
    };
    // Add the room rectangle and labels to the canvas
    canvas.add(roomRect);
    canvas.add(widthLabel, heightLabel, roomIdLabel);
    canvas.centerObject(roomRect);
    canvas.setActiveObject(roomRect);
    canvas.renderAll();
    // Store the labels inside the room object
    roomRect.widthLabel = widthLabel;
    roomRect.heightLabel = heightLabel;
    roomRect.roomIdLabel = roomIdLabel;
    // Set up event listeners to update labels on any modification
    roomRect.on("selected", updateLabels);
    roomRect.on("moving", updateLabels);
    roomRect.on("scaling", updateLabels);
    roomRect.on("modified", updateLabels);
    // Store room data in the global `rooms` array
    rooms.push({
        id: String(roomId),
        roomRect,
        widthLabel,
        heightLabel
    });
    return {
        widthLabel,
        heightLabel,
        id: roomIdString
    };
};
// Helper function to set dimensions (ensure you provide implementation)
function setDimensions(dimensions) {}
}}),
"[externals]/module [external] (module, cjs)": (function(__turbopack_context__) {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, m: module, e: exports, t: __turbopack_require_real__ } = __turbopack_context__;
{
const mod = __turbopack_external_require__("module", () => require("module"));

module.exports = mod;
}}),
"[project]/app/roomplanner/functions/export.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
// export.tsx
__turbopack_esm__({
    "exportData": (()=>exportData),
    "handleExport": (()=>handleExport)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jspdf$2f$dist$2f$jspdf$2e$es$2e$min$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/jspdf/dist/jspdf.es.min.js [app-ssr] (ecmascript)");
;
const handleExport = (canvas)=>{
    if (!canvas) return;
    // Set the background color to white for a clean export
    canvas.backgroundColor = "white";
    // Define the output image size (optional: you can specify the width and height)
    const canvasWidth = canvas.getWidth();
    const canvasHeight = canvas.getHeight();
    // Create an off-screen canvas to apply watermark
    const offScreenCanvas = document.createElement("canvas");
    const ctx = offScreenCanvas.getContext("2d");
    // Check if ctx is null
    if (!ctx) {
        throw new Error("Failed to get canvas context");
    }
    // Set the size of the off-screen canvas to match the main canvas
    offScreenCanvas.width = canvasWidth;
    offScreenCanvas.height = canvasHeight;
    // Draw the canvas content onto the off-screen canvas
    const img = new window.Image();
    img.crossOrigin = "anonymous"; // Enable cross-origin access
    img.src = canvas.toDataURL("image/png"); // Export as PNG
    img.onload = ()=>{
        // Draw the original canvas image onto the off-screen canvas
        ctx.drawImage(img, 0, 0);
        // Now apply the watermark to the off-screen canvas
        const watermarkImg = new window.Image();
        watermarkImg.crossOrigin = "anonymous"; // Enable cross-origin access
        watermarkImg.src = "/infinitech.png"; // Watermark image path
        watermarkImg.onload = ()=>{
            // Control watermark size (adjust this value to change the size)
            const watermarkSize = 0.15; // 15% of the canvas width/height
            const watermarkWidth = offScreenCanvas.width * watermarkSize;
            const watermarkHeight = offScreenCanvas.height * watermarkSize;
            // Set transparency of the watermark
            ctx.globalAlpha = 0.25; // Set transparency to 25%
            // Draw watermark at the four corners
            ctx.drawImage(watermarkImg, 10, 10, watermarkWidth, watermarkHeight); // Upper Left
            ctx.drawImage(watermarkImg, offScreenCanvas.width - watermarkWidth - 10, 10, watermarkWidth, watermarkHeight); // Upper Right
            ctx.drawImage(watermarkImg, 10, offScreenCanvas.height - watermarkHeight - 10, watermarkWidth, watermarkHeight); // Lower Left
            ctx.drawImage(watermarkImg, offScreenCanvas.width - watermarkWidth - 10, offScreenCanvas.height - watermarkHeight - 10, watermarkWidth, watermarkHeight); // Lower Right
            // Draw watermark in the center
            ctx.drawImage(watermarkImg, offScreenCanvas.width / 2 - watermarkWidth / 2, offScreenCanvas.height / 2 - watermarkHeight / 2, watermarkWidth, watermarkHeight); // Center
            // Convert the off-screen canvas back to a data URL (with watermark)
            const finalImage = offScreenCanvas.toDataURL("image/png");
            // Create a downloadable link for the image with watermark
            const a = document.createElement("a");
            a.href = finalImage; // Use the image data with watermark
            a.download = "RoomPlanner.png"; // Set the download file name
            a.click(); // Trigger the download
        };
    };
};
const exportData = (canvas, imageDetails)=>{
    const doc = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jspdf$2f$dist$2f$jspdf$2e$es$2e$min$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsPDF"](); // Initialize jsPDF
    // Define export data structure
    const exportData = {
        rooms: {},
        images: []
    };
    if (!canvas) {
        console.error("Canvas not available for export.");
        return;
    }
    // Regular expression to match room titles like "Room-1", "Room-2"
    const roomRegex = /^Room-\d+$/;
    // Collect room details
    canvas.getObjects().forEach((obj)=>{
        if (obj.id && roomRegex.test(obj.id) && // Ensures only valid room names are captured
        obj.type === "rect" && // Ensures it's a room and not a label
        !obj.id.includes("-widthLabel") && !obj.id.includes("-heightLabel")) {
            const pixelsPerBox = 50;
            const metersPerBox = 0.5;
            const widthInMeters = obj.width * obj.scaleX / pixelsPerBox * metersPerBox;
            const heightInMeters = obj.height * obj.scaleY / pixelsPerBox * metersPerBox;
            // Find width and height labels
            const widthLabelObj = canvas.getObjects().find((o)=>o.id === `${obj.id}-widthLabel`);
            const heightLabelObj = canvas.getObjects().find((o)=>o.id === `${obj.id}-heightLabel`);
            const roomIdLabelObj = canvas.getObjects().find((o)=>o.id === obj.id);
            // Log the object to check if the label exists
            console.log(`Room: ${obj.id}, Room Label Object:`, roomIdLabelObj);
            // Use the room ID as a fallback label if no label is found
            const roomLabel = roomIdLabelObj && roomIdLabelObj.text ? roomIdLabelObj.text : obj.id;
            exportData.rooms[obj.id] = {
                id: obj.id,
                width: widthInMeters.toFixed(2),
                height: heightInMeters.toFixed(2),
                widthLabel: widthLabelObj ? widthLabelObj.text : "",
                heightLabel: heightLabelObj ? heightLabelObj.text : "",
                roomIdLabel: roomLabel
            };
        }
    });
    // Collect image details (UNCHANGED)
    imageDetails.forEach((imageDetail)=>{
        exportData.images.push({
            imageId: imageDetail.imageId,
            widthLabel: imageDetail.widthLabel.text,
            heightLabel: imageDetail.heightLabel.text
        });
    });
    // Set up PDF title
    doc.setFontSize(12);
    doc.text("Room and Image Details:", 14, 10);
    // Set up room details in the PDF
    doc.setFontSize(10);
    let yPosition = 20; // Start position for room details
    Object.values(exportData.rooms).forEach((room)=>{
        doc.setFontSize(11);
        doc.text(`${room.roomIdLabel} - Width: ${room.width} m - Height: ${room.height} m`, 14, yPosition);
        yPosition += 8; // Move to next line for the next room
    });
    // Set up image details in the PDF (UNCHANGED)
    yPosition += 10; // Add space between rooms and images
    exportData.images.forEach((image)=>{
        doc.text(`${image.imageId} - Width Label: ${image.widthLabel} - Height Label: ${image.heightLabel}`, 14, yPosition);
        yPosition += 10; // Move to next line
    });
    // Save the PDF file
    doc.save("RoomPlanner.pdf");
    console.log("Exported Data:", exportData);
};
}}),
"[project]/app/roomplanner/functions/genarateImage.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "handleItemClick": (()=>handleItemClick)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/fabric/dist/index.min.mjs [app-ssr] (ecmascript)");
;
const handleItemClick = (item, canvas, setAltTextCounters, setImageDetails, setLoadedImageIds, loadedImageIds)=>{
    if (!canvas) {
        console.error("Canvas not initialized yet.");
        return;
    }
    const category = item.dataset.category;
    const picture = item.dataset.picture;
    if (!category || !picture) {
        console.error("Missing category or picture data.");
        return;
    }
    const scaling = 1;
    const width = Number(item.dataset.width) * 2.8 / scaling;
    const height = Number(item.dataset.height) * 2.8 / scaling;
    const imageURL = `/${encodeURIComponent(picture)}`;
    const altText = item.getAttribute("alt") || "";
    const imgElement = new window.Image();
    imgElement.src = imageURL;
    setAltTextCounters((prevCounters)=>{
        const newCounters = {
            ...prevCounters
        };
        const newCount = (newCounters[altText] || 0) + 1;
        newCounters[altText] = newCount;
        const imageId = `${altText} item-${newCount}`;
        // If image has already been loaded, skip
        if (loadedImageIds.has(imageId)) {
            return newCounters;
        }
        imgElement.onload = ()=>{
            if (!canvas) return; // Skip if canvas was reset before image loaded
            const img = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Image(imgElement, {
                left: 0,
                top: 0,
                scaleX: width / imgElement.width,
                scaleY: height / imgElement.height
            });
            img.id = imageId;
            setLoadedImageIds(new Set(loadedImageIds.add(imageId))); // Track the image
            canvas.add(img);
            canvas.centerObject(img);
            canvas.renderAll();
            // Labels
            const imgIdLabel = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Textbox(imageId, {
                fontSize: 22,
                fill: "#000000",
                width: 300,
                editable: false,
                textAlign: "center",
                selectable: false,
                zIndex: "1000"
            });
            const widthLabel = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Textbox("", {
                editable: false,
                fontSize: 10,
                fill: "#000000",
                selectable: false
            });
            const heightLabel = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Textbox("", {
                editable: false,
                fontSize: 10,
                fill: "#000000",
                selectable: false
            });
            const updateLabels = ()=>{
                if (!img || !canvas) return; // Skip updates if canvas reset
                const imgWidth = Math.round(img.width * img.scaleX);
                const imgHeight = Math.round(img.height * img.scaleY);
                const pixelsPerBox = 50;
                const metersPerBox = 0.5;
                const widthInMeters = imgWidth / pixelsPerBox * metersPerBox;
                const heightInMeters = imgHeight / pixelsPerBox * metersPerBox;
                const enlargedFontSize = 14;
                imgIdLabel.set({
                    text: `${imageId}`,
                    left: img.left - 80,
                    top: img.top - 80
                });
                widthLabel.set({
                    text: `${widthInMeters.toFixed(2)} m`,
                    left: img.left + img.getScaledWidth() / 2,
                    top: img.top + img.getScaledHeight() + 10,
                    fontSize: enlargedFontSize
                });
                heightLabel.set({
                    text: `${heightInMeters.toFixed(2)} m`,
                    left: img.left - 30,
                    top: img.top + img.getScaledHeight() / 2,
                    fontSize: enlargedFontSize
                });
                canvas.renderAll();
            };
            canvas.add(widthLabel, heightLabel, imgIdLabel);
            updateLabels();
            img.on("selected", updateLabels);
            img.on("moving", updateLabels);
            img.on("scaling", updateLabels);
            img.on("modified", updateLabels);
            img.widthLabel = widthLabel;
            img.heightLabel = heightLabel;
            img.imgIdLabel = imgIdLabel;
            setImageDetails((prevDetails)=>[
                    ...prevDetails,
                    {
                        imageId,
                        widthLabel,
                        heightLabel
                    }
                ]);
        };
        imgElement.onerror = (error)=>{
            console.error("Error loading image:", error);
        };
        return newCounters;
    });
};
}}),
"[project]/app/roomplanner/functions/resetCanva.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "resetCanvas": (()=>resetCanvas)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$addGrid$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/app/roomplanner/functions/addGrid.tsx [app-ssr] (ecmascript)");
;
const resetCanvas = (canvasInstance, setImageDetails, setRoomIdCounter, setAltTextCounters, setLoadedImageIds // Add this parameter to reset the loaded image IDs
)=>{
    if (!canvasInstance) return;
    // Clear the canvas
    canvasInstance.clear();
    // Re-add the grid after clearing
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$addGrid$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addGrid"])(canvasInstance);
    // Reset state values
    setImageDetails([]);
    setRoomIdCounter(1);
    setAltTextCounters({});
    setLoadedImageIds(new Set()); // Clear loaded images
};
}}),
"[project]/app/roomplanner/functions/addTextbox.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "addTextbox": (()=>addTextbox)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/fabric/dist/index.min.mjs [app-ssr] (ecmascript)");
;
// Function to display textbox dimensions
const displayDimensions = (textbox)=>{
    const width = textbox.width;
    const height = textbox.height;
};
const addTextbox = (canvas)=>{
    if (!canvas) return;
    // Create a fabric.js textbox
    const textbox = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Textbox("Click to edit", {
        left: 100,
        top: 100,
        fontSize: 20,
        width: 200,
        height: 50,
        editable: true,
        fill: "black",
        backgroundColor: "white",
        fontFamily: "Arial",
        fontWeight: "normal"
    });
    // Add the textbox to the canvas
    canvas.add(textbox);
    canvas.setActiveObject(textbox);
    canvas.renderAll(); // Re-render the canvas to display the new object
    // After adding the textbox, display its dimensions
    displayDimensions(textbox); // Call displayDimensions to show textbox dimensions
    // Add event listeners to update dimensions on selection, moving, scaling, or modification
    textbox.on("selected", ()=>displayDimensions(textbox));
    textbox.on("moving", ()=>displayDimensions(textbox));
    textbox.on("scaling", ()=>displayDimensions(textbox));
    textbox.on("modified", ()=>displayDimensions(textbox)); // Finalize on modification
};
}}),
"[project]/app/roomplanner/functions/toggleLabels.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "default": (()=>__TURBOPACK__default__export__)
});
// Define the toggleLabels function
const toggleLabels = (canvas, labelsVisible, setLabelsVisible)=>{
    if (!canvas) return;
    const selectedObject = canvas.getActiveObject();
    if (selectedObject && selectedObject.type === "rect") {
        // If a room (rectangle) is selected, only toggle its associated labels
        const widthLabel = selectedObject.widthLabel;
        const heightLabel = selectedObject.heightLabel;
        // Toggle visibility for the selected room's labels
        if (widthLabel) {
            widthLabel.set("visible", !widthLabel.visible);
        }
        if (heightLabel) {
            heightLabel.set("visible", !heightLabel.visible);
        }
    } else if (selectedObject && selectedObject.type === "image") {
        // If an image is selected, toggle the visibility for its associated labels
        const widthLabel = selectedObject.widthLabel;
        const heightLabel = selectedObject.heightLabel;
        // Toggle visibility for the selected image's labels
        if (widthLabel) {
            widthLabel.set("visible", !widthLabel.visible);
        }
        if (heightLabel) {
            heightLabel.set("visible", !heightLabel.visible);
        }
    } else {
        // If no room or image is selected, toggle visibility for all labels on the canvas
        const allObjects = canvas.getObjects();
        allObjects.forEach((object)=>{
            if ((object.type === "text" || object.type === "textbox") && object !== selectedObject) {
                object.set("visible", labelsVisible);
            }
        });
    }
    // Toggle the visibility state
    setLabelsVisible((prevState)=>!prevState);
    // Re-render the canvas to apply the visibility changes
    canvas.renderAll();
};
const __TURBOPACK__default__export__ = toggleLabels;
}}),
"[project]/app/data/furnitureData.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "furnitureData": (()=>furnitureData)
});
const commonFurnitureData = [
    {
        name: "Sofas",
        picture: "/RoomPlanner/Living Room/1132423705.png",
        width: 228.6,
        height: 99.06,
        category: "Living Room"
    },
    {
        name: "Loveseats",
        picture: "/RoomPlanner/Living Room/1243345615.png",
        width: 167.64,
        height: 96.52,
        category: "Living Room"
    },
    {
        name: "Reclining Sofas",
        picture: "/RoomPlanner/Living Room/1174906435.png",
        width: 241.3,
        height: 101.6,
        category: "Living Room"
    },
    {
        name: "Rocker Recliner",
        picture: "/RoomPlanner/Living Room/1745177693.png",
        width: 99.06,
        height: 99.06,
        category: "Living Room"
    },
    {
        name: "Wing Chairs",
        picture: "/RoomPlanner/Living Room/2124960037.png",
        width: 81.28,
        height: 88.9,
        category: "Living Room"
    },
    {
        name: "Bunk Beds",
        picture: "/RoomPlanner/Bedroom/9486650.png",
        width: 193.04,
        height: 142.24,
        category: "Bedroom"
    },
    {
        name: "Nightstands",
        picture: "/RoomPlanner/Bedroom/215817956.png",
        width: 66.04,
        height: 45.72,
        category: "Bedroom"
    },
    {
        name: "Panel Beds",
        picture: "/RoomPlanner/Bedroom/771289725.png",
        width: 160.02,
        height: 210.82,
        category: "Bedroom"
    },
    {
        name: "Poster Beds",
        picture: "/RoomPlanner/Bedroom/1980902233.png",
        width: 182.88,
        height: 218.44,
        category: "Bedroom"
    },
    {
        name: "Sleigh Beds",
        picture: "/RoomPlanner/Bedroom/1337412148.png",
        width: 170.18,
        height: 228.6,
        category: "Bedroom"
    },
    {
        name: "Dining Arm Chairs",
        picture: "/RoomPlanner/Dining Room/1595380367.png",
        width: 63.5,
        height: 60.96,
        category: "Dining Room"
    },
    {
        name: "Dining Side Chairs",
        picture: "/RoomPlanner/Dining Room/396017649.png",
        width: 50.8,
        height: 55.8,
        category: "Dining Room"
    },
    {
        name: "Dining Tables",
        picture: "/RoomPlanner/Dining Room/1781466465.png",
        width: 134.62,
        height: 147.32,
        category: "Dining Room"
    },
    {
        name: "Pub Tables",
        picture: "/RoomPlanner/Dining Room/2126708219.png",
        width: 114.3,
        height: 119.38,
        category: "Dining Room"
    },
    {
        name: "Servers",
        picture: "/RoomPlanner/Dining Room/202785245.png",
        width: 307.34,
        height: 50.8,
        category: "Dining Room"
    },
    {
        name: "Closed Bookcases",
        picture: "/RoomPlanner/Home Office/1202722276.png",
        width: 101.6,
        height: 40.64,
        category: "Home Office"
    },
    {
        name: "Desk Hutch Sets",
        picture: "/RoomPlanner/Home Office/116396946.png",
        width: 139.7,
        height: 63.5,
        category: "Home Office"
    },
    {
        name: "Open Bookcases",
        picture: "/RoomPlanner/Home Office/362099337.png",
        width: 86.36,
        height: 35.56,
        category: "Home Office"
    },
    {
        name: "Single Pedestal Desks",
        picture: "/RoomPlanner/Home Office/530986763.png",
        width: 124.46,
        height: 55.88,
        category: "Home Office"
    },
    {
        name: "Table Desks",
        picture: "/RoomPlanner/Home Office/847214268.png",
        width: 127,
        height: 66.04,
        category: "Home Office"
    },
    {
        name: "Rugs",
        picture: "/RoomPlanner/Miscellaneous/263639812.png",
        width: 228.6,
        height: 154.94,
        category: "Miscellaneous"
    },
    {
        name: "Door Opens Left",
        picture: "/RoomPlanner/Structural/2062599889.png",
        width: 91.44,
        height: 70,
        category: "Structural"
    },
    {
        name: "Door Opens Right",
        picture: "/RoomPlanner/Structural/366401021.png",
        width: 91.44,
        height: 70,
        category: "Structural"
    },
    {
        name: "French Doors",
        picture: "/RoomPlanner/Structural/1861061313.png",
        width: 203.2,
        height: 91.44,
        category: "Structural"
    },
    {
        name: "Fireplace",
        picture: "/RoomPlanner/Structural/23175773.png",
        width: 132.08,
        height: 22.86,
        category: "Structural"
    },
    {
        name: "Sliding Doors",
        picture: "/RoomPlanner/Structural/652179417.png",
        width: 203.2,
        height: 12.7,
        category: "Structural"
    },
    {
        name: "Window",
        picture: "/RoomPlanner/Structural/1210572537.png",
        width: 139.7,
        height: 7.62,
        category: "Structural"
    },
    {
        name: "Toilets",
        picture: "/RoomPlanner/Bathroom/596380351.png",
        width: 30.5,
        height: 73.5,
        category: "Bathroom"
    },
    {
        name: "Pedestal Sinks",
        picture: "/RoomPlanner/Bathroom/178413739.png",
        width: 55.8,
        height: 87,
        category: "Bathroom"
    },
    {
        name: "Bathtubs",
        picture: "/RoomPlanner/Bathroom/1375049375.png",
        width: 170,
        height: 75,
        category: "Bathroom"
    },
    {
        name: "Ovens",
        picture: "/RoomPlanner/Kitchen/768782455.png",
        width: 91.4,
        height: 95.3,
        category: "Kitchen"
    },
    {
        name: "Sinks",
        picture: "/RoomPlanner/Kitchen/674100858.png",
        width: 106.3,
        height: 50.8,
        category: "Kitchen"
    },
    {
        name: "Refrigerators",
        picture: "/RoomPlanner/Kitchen/540764304.png",
        width: 60.96,
        height: 152.4,
        category: "Kitchen"
    },
    {
        name: "Partitions",
        picture: "/RoomPlanner/Structural/141703244.png",
        width: 100,
        height: 7.62,
        category: "Structural"
    },
    {
        name: "Queen Beds",
        picture: "/RoomPlanner/Bedroom/254019203.jpg",
        width: 152,
        height: 190,
        category: "Bedroom"
    },
    {
        name: "King Beds",
        picture: "/RoomPlanner/Bedroom/633048086.jpg",
        width: 182,
        height: 198,
        category: "Bedroom"
    },
    {
        name: "Double Beds",
        picture: "/RoomPlanner/Bedroom/122449278.jpg",
        width: 120,
        height: 190,
        category: "Bedroom"
    },
    {
        name: "Single Beds",
        picture: "/RoomPlanner/Bedroom/840872244.jpg",
        width: 91,
        height: 190,
        category: "Bedroom"
    },
    {
        name: "Twin Beds",
        picture: "/RoomPlanner/Bedroom/428510373.jpg",
        width: 96.52,
        height: 190,
        category: "Bedroom"
    }
];
const furnitureData = {
    dmci: commonFurnitureData,
    abic: commonFurnitureData,
    megaworld: commonFurnitureData,
    default: commonFurnitureData
};
}}),
"[project]/lib/utils.ts [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "cn": (()=>cn)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-ssr] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
}}),
"[project]/components/ui/accordion.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "Accordion": (()=>Accordion),
    "AccordionContent": (()=>AccordionContent),
    "AccordionItem": (()=>AccordionItem),
    "AccordionTrigger": (()=>AccordionTrigger)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/lib/utils.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$accordion$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/@radix-ui/react-accordion/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__ = __turbopack_import__("[project]/node_modules/lucide-react/dist/esm/icons/chevron-down.js [app-ssr] (ecmascript) <export default as ChevronDown>");
"use client";
;
;
;
;
;
const Accordion = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$accordion$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Root;
const AccordionItem = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.forwardRef(({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$accordion$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Item, {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("border-b", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/accordion.tsx",
        lineNumber: 15,
        columnNumber: 3
    }, this));
AccordionItem.displayName = "AccordionItem";
const AccordionTrigger = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.forwardRef(({ className, children, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$accordion$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Header, {
        className: "flex",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$accordion$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Trigger, {
            ref: ref,
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180", className),
            ...props,
            children: [
                children,
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$down$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronDown$3e$__["ChevronDown"], {
                    className: "h-4 w-4 shrink-0 transition-transform duration-200"
                }, void 0, false, {
                    fileName: "[project]/components/ui/accordion.tsx",
                    lineNumber: 37,
                    columnNumber: 7
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/ui/accordion.tsx",
            lineNumber: 28,
            columnNumber: 5
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ui/accordion.tsx",
        lineNumber: 27,
        columnNumber: 3
    }, this));
AccordionTrigger.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$accordion$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Trigger.displayName;
const AccordionContent = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.forwardRef(({ className, children, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$accordion$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Content, {
        ref: ref,
        className: "overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
        ...props,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("pb-4 pt-0", className),
            children: children
        }, void 0, false, {
            fileName: "[project]/components/ui/accordion.tsx",
            lineNumber: 52,
            columnNumber: 5
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/ui/accordion.tsx",
        lineNumber: 47,
        columnNumber: 3
    }, this));
AccordionContent.displayName = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$accordion$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Content.displayName;
;
}}),
"[project]/app/roomplanner/page.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$displayDimension$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/app/roomplanner/functions/displayDimension.tsx [app-ssr] (ecmascript)"); // Adjust the import path based on your project structure
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$zoom$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/app/roomplanner/functions/zoom.tsx [app-ssr] (ecmascript)"); // Import zoom function
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$addGrid$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/app/roomplanner/functions/addGrid.tsx [app-ssr] (ecmascript)"); // Import default export
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$generateRoom$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/app/roomplanner/functions/generateRoom.tsx [app-ssr] (ecmascript)"); // Import createRoom function
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$export$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/app/roomplanner/functions/export.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$genarateImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/app/roomplanner/functions/genarateImage.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$resetCanva$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/app/roomplanner/functions/resetCanva.tsx [app-ssr] (ecmascript)"); // Import the function
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$addTextbox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/app/roomplanner/functions/addTextbox.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$toggleLabels$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/app/roomplanner/functions/toggleLabels.tsx [app-ssr] (ecmascript)"); // Import the function
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2f$furnitureData$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/app/data/furnitureData.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$accordion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/components/ui/accordion.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/fabric/dist/index.min.mjs [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
;
;
;
;
;
;
const RoomPlanner = ()=>{
    const { slug } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useParams"])(); // Capture the dynamic slug from the URL
    const [furniture, setFurniture] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [isOpen, setIsOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [canvasInstance, setCanvasInstance] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [dimensions, setDimensions] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        width: 0,
        height: 0
    });
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const [altTextCounters, setAltTextCounters] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({});
    const [imageDetails, setImageDetails] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [roomIdCounter, setRoomIdCounter] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const [loadedImageIds, setLoadedImageIds] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(new Set());
    const [labelsVisible, setLabelsVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(true);
    const isEmpty = !Array.isArray(furniture) || furniture.length === 0;
    const popupRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // Fall back to "default" furniture set whenever there's no slug,
        // or when the slug doesn't match a known key in furnitureData.
        const key = slug || "default";
        const fetchedFurniture = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2f$furnitureData$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["furnitureData"][key] || __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2f$furnitureData$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["furnitureData"]["default"] || [];
        setFurniture(fetchedFurniture);
        console.log(key, fetchedFurniture);
    }, [
        slug
    ]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const handleClickOutside = (event)=>{
            if (popupRef.current && !popupRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        if (isOpen) {
            document.addEventListener("mousedown", handleClickOutside);
        } else {
            document.removeEventListener("mousedown", handleClickOutside);
        }
        return ()=>{
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [
        isOpen
    ]);
    const groupedFurniture = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (!furniture || !Array.isArray(furniture)) return {}; // Ensure furniture is a valid array
        return furniture.reduce((acc, item)=>{
            if (!acc[item.category]) {
                acc[item.category] = [];
            }
            acc[item.category].push(item);
            return acc;
        }, {});
    }, [
        furniture
    ]);
    // Your room creation and display logic
    const handleRoomGeneration = ()=>{
        if (canvasInstance) {
            const width = 5; // in meters
            const height = 5; // in meters
            const scaling = 1; // Adjust scaling factor as needed
            const roomData = (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$generateRoom$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createRoom"])(canvasInstance, width, height, scaling, roomIdCounter);
            if (roomData) {
                // Increment roomIdCounter after creating the room
                setRoomIdCounter((prev)=>prev + 1);
            }
        }
    };
    const deleteElement = (canvas)=>{
        if (!canvas) return;
        const activeObject = canvas.getActiveObject();
        if (activeObject) {
            if (activeObject instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Rect) {
                // Handle deleting a room (roomRect)
                const room = activeObject;
                canvas.remove(room);
                if (room.widthLabel) canvas.remove(room.widthLabel);
                if (room.heightLabel) canvas.remove(room.heightLabel);
                if (room.roomIdLabel) canvas.remove(room.roomIdLabel);
            } else if (activeObject instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Image) {
                // Handle deleting an image
                const image = activeObject;
                canvas.remove(image);
                if (image.widthLabel) canvas.remove(image.widthLabel);
                if (image.heightLabel) canvas.remove(image.heightLabel);
                if (image.imgIdLabel) canvas.remove(image.imgIdLabel);
            } else if (activeObject instanceof __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Textbox) {
                // Handle deleting a textbox
                const textbox = activeObject;
                canvas.remove(textbox);
            }
            canvas.renderAll(); // Re-render the canvas to apply changes
        } else {
            console.error("No active object selected.");
        }
    };
    const initCanvas = ()=>{
        if (canvasInstance) {
            canvasInstance.dispose(); // Dispose of the existing canvas if any
        }
        // Create a new canvas instance
        const newCanvas = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$fabric$2f$dist$2f$index$2e$min$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__.Canvas("canvas", {
            width: window.innerWidth,
            height: window.innerHeight,
            preserveObjectStacking: true
        });
        // Add the grid to the new canvas
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$addGrid$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addGrid"])(newCanvas);
        // Update the state with the new canvas instance
        setCanvasInstance(newCanvas);
    };
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        initCanvas();
        setTimeout(()=>initCanvas(), 100); // Call 2nd time after 100ms
        return ()=>{
            canvasInstance?.dispose();
        };
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (canvasInstance) {
            // Add event listeners to canvas to update dimensions when objects are moved or resized
            const updateDimensions = (event)=>{
                const { target } = event;
                if (target && target.width && target.height) {
                    (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$displayDimension$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["displayDimensions"])(target, setDimensions); // Update the dimensions state
                }
            };
            canvasInstance.on("object:modified", updateDimensions);
            canvasInstance.on("object:moving", updateDimensions);
            canvasInstance.on("object:scaling", updateDimensions);
            return ()=>{
                canvasInstance.off("object:modified", updateDimensions);
                canvasInstance.off("object:moving", updateDimensions);
                canvasInstance.off("object:scaling", updateDimensions);
            };
        }
    }, [
        canvasInstance
    ]); // Make sure canvasInstance is updated
    if (isEmpty) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "fixed inset-0 flex justify-center items-center bg-black bg-opacity-80 text-white text-2xl font-bold",
            children: "Data is not available. Please try again later."
        }, void 0, false, {
            fileName: "[project]/app/roomplanner/page.tsx",
            lineNumber: 221,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col header-container overflow-hidden h-screen",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "header-container bg-blue-500",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "button-container flex flex-wrap gap-1 justify-center p-3 bg-blue-500",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>{
                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$resetCanva$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resetCanvas"])(canvasInstance, setImageDetails, setRoomIdCounter, setAltTextCounters, setLoadedImageIds);
                                initCanvas();
                            },
                            className: "h-12 bg-blue-600 text-white text-md rounded-lg px-4 py-2 hover:opacity-90 w-36",
                            children: "New"
                        }, void 0, false, {
                            fileName: "[project]/app/roomplanner/page.tsx",
                            lineNumber: 232,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: handleRoomGeneration,
                            className: "h-12 bg-blue-600 text-white text-md rounded-lg px-4 py-2 hover:opacity-90 w-36",
                            children: "Add Room"
                        }, void 0, false, {
                            fileName: "[project]/app/roomplanner/page.tsx",
                            lineNumber: 248,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$addTextbox$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["addTextbox"])(canvasInstance),
                            className: "h-12 bg-blue-600 text-white text-md rounded-lg px-4 py-2 hover:opacity-90 w-36",
                            children: "Add Text"
                        }, void 0, false, {
                            fileName: "[project]/app/roomplanner/page.tsx",
                            lineNumber: 254,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>deleteElement(canvasInstance),
                            className: "h-12 bg-blue-600 text-white text-md rounded-lg px-4 py-2 hover:opacity-90 w-36",
                            children: "Delete"
                        }, void 0, false, {
                            fileName: "[project]/app/roomplanner/page.tsx",
                            lineNumber: 260,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$zoom$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["handleZoom"])(canvasInstance, true),
                            className: "h-12 bg-blue-600 text-white text-md rounded-lg px-4 py-2 hover:opacity-90 w-36",
                            children: "Zoom In"
                        }, void 0, false, {
                            fileName: "[project]/app/roomplanner/page.tsx",
                            lineNumber: 267,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$zoom$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["handleZoom"])(canvasInstance, false),
                            className: "h-12 bg-blue-600 text-white text-md rounded-lg px-4 py-2 hover:opacity-90 w-36",
                            children: "Zoom Out"
                        }, void 0, false, {
                            fileName: "[project]/app/roomplanner/page.tsx",
                            lineNumber: 273,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "relative",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>setIsOpen(true),
                                    className: "h-12 bg-blue-600 text-white text-md rounded-lg px-4 py-2 hover:opacity-90 w-36",
                                    children: "Export"
                                }, void 0, false, {
                                    fileName: "[project]/app/roomplanner/page.tsx",
                                    lineNumber: 282,
                                    columnNumber: 13
                                }, this),
                                isOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    ref: popupRef,
                                    className: "absolute top-14 left-0 bg-white border shadow-lg rounded-lg p-2 w-40 z-50",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>{
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$export$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["handleExport"])(canvasInstance);
                                                setIsOpen(false);
                                            },
                                            className: "block w-full text-center px-2 py-2 text-black hover:bg-gray-200 rounded-md border-black",
                                            children: "Export to Image"
                                        }, void 0, false, {
                                            fileName: "[project]/app/roomplanner/page.tsx",
                                            lineNumber: 295,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            onClick: ()=>{
                                                (0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$export$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["exportData"])(canvasInstance, imageDetails);
                                                setIsOpen(false);
                                            },
                                            className: "block w-full text-center px-4 py-2 text-black hover:bg-gray-200 rounded-md",
                                            children: "Export to PDF"
                                        }, void 0, false, {
                                            fileName: "[project]/app/roomplanner/page.tsx",
                                            lineNumber: 304,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/roomplanner/page.tsx",
                                    lineNumber: 291,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/roomplanner/page.tsx",
                            lineNumber: 280,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            onClick: ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$toggleLabels$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"])(canvasInstance, labelsVisible, setLabelsVisible),
                            className: "h-12 bg-blue-600 text-white text-md rounded-lg px-4 py-2 hover:opacity-90 w-36",
                            children: "On/Off Label"
                        }, void 0, false, {
                            fileName: "[project]/app/roomplanner/page.tsx",
                            lineNumber: 317,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/roomplanner/page.tsx",
                    lineNumber: 231,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/roomplanner/page.tsx",
                lineNumber: 230,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "flex w-full h-full",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "w-72 bg-white p-2 h-full overflow-y-auto flex-shrink-0 relative z-10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$accordion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Accordion"], {
                            type: "single",
                            collapsible: true,
                            children: Object.entries(groupedFurniture).map(([category, items])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$accordion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AccordionItem"], {
                                    value: category,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$accordion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AccordionTrigger"], {
                                            className: "w-full",
                                            children: category
                                        }, void 0, false, {
                                            fileName: "[project]/app/roomplanner/page.tsx",
                                            lineNumber: 334,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$accordion$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["AccordionContent"], {
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "grid grid-cols-2 gap-4",
                                                children: items.map((item)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "text-center",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h4", {
                                                                children: item.name
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/roomplanner/page.tsx",
                                                                lineNumber: 341,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                children: [
                                                                    item.width,
                                                                    " x ",
                                                                    item.height
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/app/roomplanner/page.tsx",
                                                                lineNumber: 342,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                                src: `https://roomplanner-nu.vercel.app${item.picture}`,
                                                                alt: item.name,
                                                                className: "cursor-pointer w-20 h-20 mx-auto",
                                                                "data-category": item.category,
                                                                "data-picture": item.picture,
                                                                "data-width": item.width,
                                                                "data-height": item.height,
                                                                onClick: (e)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$functions$2f$genarateImage$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["handleItemClick"])(e.target, canvasInstance, setAltTextCounters, setImageDetails, setLoadedImageIds, loadedImageIds)
                                                            }, void 0, false, {
                                                                fileName: "[project]/app/roomplanner/page.tsx",
                                                                lineNumber: 345,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, item.name, true, {
                                                        fileName: "[project]/app/roomplanner/page.tsx",
                                                        lineNumber: 340,
                                                        columnNumber: 23
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/app/roomplanner/page.tsx",
                                                lineNumber: 338,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/app/roomplanner/page.tsx",
                                            lineNumber: 337,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, category, true, {
                                    fileName: "[project]/app/roomplanner/page.tsx",
                                    lineNumber: 333,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/app/roomplanner/page.tsx",
                            lineNumber: 331,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/roomplanner/page.tsx",
                        lineNumber: 330,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex-grow relative overflow-auto bg-gray-100",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-full h-full flex justify-center items-center",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                                    id: "canvas",
                                    className: "border border-black max-w-full max-h-full"
                                }, void 0, false, {
                                    fileName: "[project]/app/roomplanner/page.tsx",
                                    lineNumber: 376,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/app/roomplanner/page.tsx",
                                lineNumber: 375,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                id: "dimensionDisplay",
                                className: "text-lg w-auto fixed left-80 top-10 xl:top-20 bg-white text-black p-2 border-2 border-black rounded z-20",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: [
                                            "Height: ",
                                            dimensions.height.toFixed(2),
                                            " m"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/roomplanner/page.tsx",
                                        lineNumber: 387,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        children: [
                                            "Width: ",
                                            dimensions.width.toFixed(2),
                                            " m"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/roomplanner/page.tsx",
                                        lineNumber: 388,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/roomplanner/page.tsx",
                                lineNumber: 383,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/roomplanner/page.tsx",
                        lineNumber: 374,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/roomplanner/page.tsx",
                lineNumber: 328,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/roomplanner/page.tsx",
        lineNumber: 228,
        columnNumber: 5
    }, this);
};
const __TURBOPACK__default__export__ = RoomPlanner;
}}),
"[project]/app/roomplanner/[slug]/page.tsx [app-ssr] (ecmascript)": ((__turbopack_context__) => {
"use strict";

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, x: __turbopack_external_require__, y: __turbopack_external_import__, z: __turbopack_require_stub__ } = __turbopack_context__;
{
__turbopack_esm__({
    "default": (()=>__TURBOPACK__default__export__)
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$page$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/app/roomplanner/page.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2f$furnitureData$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/app/data/furnitureData.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$noop$2d$head$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_import__("[project]/node_modules/next/dist/client/components/noop-head.js [app-ssr] (ecmascript)"); // Import Head for modifying the document's head
"use client";
;
;
;
;
;
;
const SlugPage = ()=>{
    const { slug } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useParams"])(); // Get the slug from the URL parameters
    // Ensure that slug is treated as a string
    const slugString = Array.isArray(slug) ? slug[0] : slug;
    // Retrieve the furniture data based on the slug
    const furniture = __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$data$2f$furnitureData$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["furnitureData"][slugString] || [];
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        // Dynamically change the favicon when the slug changes
        const favicon = `/favicon/${slugString}.ico`; // Dynamic favicon based on slug
        const link = document.querySelector("link[rel='icon']");
        if (link) {
            link.href = favicon;
        }
        // Set dynamic title
        document.title = ` ${slugString ? slugString.toUpperCase() : "Explore Room Planning"} Roomplanner`; // Dynamic title
    }, [
        slugString
    ]); // Re-run the effect when slugString changes
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$noop$2d$head$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("link", {
                        rel: "icon",
                        href: "/favicon/default.ico"
                    }, void 0, false, {
                        fileName: "[project]/app/roomplanner/[slug]/page.tsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("title", {
                        children: [
                            "Room Planner -",
                            " ",
                            slugString ? slugString.toUpperCase() : "Explore Room Planning"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/roomplanner/[slug]/page.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/roomplanner/[slug]/page.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$roomplanner$2f$page$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/app/roomplanner/[slug]/page.tsx",
                lineNumber: 43,
                columnNumber: 7
            }, this),
            " "
        ]
    }, void 0, true);
};
const __TURBOPACK__default__export__ = SlugPage;
}}),
"[project]/app/roomplanner/[slug]/page.tsx [app-rsc] (ecmascript, Next.js server component, client modules ssr)": ((__turbopack_context__) => {

var { r: __turbopack_require__, f: __turbopack_module_context__, i: __turbopack_import__, s: __turbopack_esm__, v: __turbopack_export_value__, n: __turbopack_export_namespace__, c: __turbopack_cache__, M: __turbopack_modules__, l: __turbopack_load__, j: __turbopack_dynamic__, P: __turbopack_resolve_absolute_path__, U: __turbopack_relative_url__, R: __turbopack_resolve_module_id_path__, b: __turbopack_worker_blob_url__, g: global, __dirname, t: __turbopack_require_real__ } = __turbopack_context__;
{
}}),

};

//# sourceMappingURL=%5Broot%20of%20the%20server%5D__d2c900._.js.map