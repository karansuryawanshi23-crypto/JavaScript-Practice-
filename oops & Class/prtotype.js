let myName = "KARAN_SURYAWANSHI "

String.prototype.trueLength = function(){
    console.log(`${this}`);
    console.log(`True Length is: ${this.trim().length}`);

}

myName.trueLength()
"KARANxOP".trueLength()
"iceTea".trueLength()