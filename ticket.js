class ReaderTicket {
   constructor(id, fio, isActive) {
        this._id = id;
        this._fio = fio;
        this._isActive = isActive;
   }
   
   get id() {
      return this._id;
   }
   get fio() {
      return this._fio;
   }
   get isActive() {
      return this._isActive;
   }
   
   set id(value) {
      this._id = value;
   }
   set fio(value) {
      this._fio = value;
   }
   set isActive(value) {
      this._isActive = value;
   }

   show() {
      console.log(`<ReraderTicket id=${this._id}, fio=${this._fio}, isActive=${this._isActive}>`);
   }

   delete() {
      delete this;
   }

   clone() {
      return new ReaderTicket(this._id, this._fio, this._isActive);
   }

   copy() {
      return this;
   }

   #blockDueToOverdue() {
      this._isActive = false;
   }
}

export default ReaderTicket;