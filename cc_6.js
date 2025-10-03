class Employee {
    constructor(name, department) {
     this.name = name
     this.department = department
    }
    describe(){
        console.log(`${this.name} works in the ${this.department} department`)
    }

}