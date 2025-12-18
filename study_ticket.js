import ReaderTicket from "./ticket.js";

class StudyTicket extends ReaderTicket {
    constructor(id, fio, isActive, universityName) {
        super(id, fio, isActive);
        this._universityName = universityName;
    }


    get universityName() {
        return this._universityName;
    }

    set universityName(value) {
        this._universityName = value;
    }

    show() {
        console.log(`<StudyTicket id=${this._id}, fio=${this._fio}, isActive=${this._isActive}, universityName=${this._universityName}>`);
    }

    clone() {
        return new StudyTicket(this._id, this._fio, this._isActive, this._universityName);
    }
}

export default StudyTicket;