import StudyTicket from "./study_ticket.js";

const tikets = [
    new StudyTicket(1, "fio", true, "btsu"),
    new StudyTicket(2, "student", false, "mgu")
];

for (let el of tikets) {
    el.show()
}