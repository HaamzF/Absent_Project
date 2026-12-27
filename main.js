import { scanNisn } from "./api.js";
import { scanIntervalMs } from "./config.js";
import { resetResult, setResult } from "./ui.js";
import { getElement, normalizeNisn } from "./utils.js";

let isBusy = false;
let isCameraOn = false;
let lastScanTimeMs = 0;
const scanner = new Html5Qrcode("camera");

async function handleScan(rawNisn) {
    if(isBusy || Date.now() - lastScanTimeMs < scanIntervalMs) {
        return;
    }

    const nisn = normalizeNisn(rawNisn);
    isBusy = true;
    try {
        resetResult();
        const result = await scanNisn(nisn);
        setResult(result.student, result.status);
    } finally {
        isBusy = false;
        lastScanTimeMs = Date.now();
    }
}

async function startCamera() {
    if(isCameraOn) return;
    try {
        await scanner.start(
            { facingMode: "environment" },
            { fps: 10, qrbox: 250 },
            (text) => { handleScan(text) },
            () => {}
        );
        isCameraOn = true;
        } catch(e) {
        setResult(undefined, "error");
        console.error(e);
    }
}

async function stopCamera() {
    if(!isCameraOn) return;
    try {
        await scanner.stop();
        isCameraOn = false;
        scanner.clear();
        resetResult();
    } catch(e) {
        setResult(undefined, "error");
        console.error(e);
    }
}

const startEl = getElement("#scan");
const stopEl = getElement("#stop");

startEl.addEventListener("click",startCamera);
stopEl.addEventListener("click", stopCamera);

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js");
}