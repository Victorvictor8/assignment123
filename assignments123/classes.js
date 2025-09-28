class student{
    construtor(name,group,dept){
        this.name= name;
        this.group= group;

    }
    introduce(){
        return 'hi, my name is '+ this.name + ' and I am in group '+ this.group + ' and my department is '+ this.dept;

    }

}const student1= new student('John', 'A', 'Computer Science');
const student2= new student('Jane', 'B', 'Mathematics');
console