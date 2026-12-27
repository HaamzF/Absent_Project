import { STATUS } from "./config.js";
import { getElement } from "./utils.js";

const nameEl = getElement("#result .name");
const classEl = getElement("#result .class");
const statusEl = getElement("#result .status");

function showStudent(student) {
    if(!student) {
        nameEl.textContent = "-";
        classEl.textContent = "-";
        return;
    }
    nameEl.textContent = student.nama;
    classEl.textContent = student.kelas;
}

function showStatus(status) {
    statusEl.className = "status " + status;
    statusEl.textContent = STATUS[status];
}

export function setResult(student, status) {
    showStudent(student);
    showStatus(status);
}

export function resetResult() {
    nameEl.textContent = "Nama";
    classEl.textContent = "Kelas";
    showStatus("default");
}