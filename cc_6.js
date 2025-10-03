class Employee {
    constructor(name, department) {
     this.name = name
     this.department = department
    }
    describe(){
       return (`${this.name} works in the ${this.department} department`)
    }

}

class Manager extends Employee {
    constructor(name, department, teamSize) {
        super(name, department)
            this.teamSize = teamSize
    }
    describe() {
        return (`${this.name} works in the ${this.department} department with a ${this.teamSize} people`)
    }
}

const employees = [
    new Employee("John", "Plumbing"),
    new Employee("Paul","Garden"),
    new Employee("Killian", "Sport")
];

const managers = [
    new Manager("Rich", "Kitchen",2),
    new Manager("Patrick","Stone", 4),
    new Manager("George", "Animal", 3)
];
