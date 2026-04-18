class Human{
    private name: string
    private static legs=2


    constructor(name:string){
        this.name=name
    }
    get getName():string{
        return this.name
    }

    getDetails():void{
        console.log(`Human: ${this.name}`)
    }

    static getLegs():number{
        return this.legs;
    }
}

class Employee extends Human{
    private salary: number

    constructor(name:string,salary: number){
        super(name)
        this.salary=salary
    }
    
    get getSalary():number{
        return this.salary
    }

    getDetails():void{
        console.log(`Employee:${this.getName}:${this.salary}`)
    }
}

// const e1:Human=new Employee("sunny",50000)

// e1.getDetails()
// console.log(Employee.getLegs())
class StackOverFlowError extends Error{
    name:string
    constructor(message:string){
        super(message)
        this.name="StackOverFlowError"
    }
}
class StackUnderFlowError extends Error{
    name:string
    constructor(message:string){
        super(message)
        this.name="StackUnderFlowError"
    }
}

interface IStack<T>{
    push(element:T):void;
    pop():T;
    peep():T|null;
    isEmpty():boolean;
    size():number;

}
class Stack<T> implements IStack<T>{
    private items: T[]
    private capacity:number

    constructor(capacity:number){
        this.capacity=capacity
        this.items=new Array<T>()
    }

    push(element:T):void{
        if(this.size()!=this.capacity){
            this.items.push(element)
        }else{
            throw new StackOverFlowError("Stack is Full")
        }

    }
    pop():T{
        const el= this.items.pop()
        if(!el) throw new StackUnderFlowError("Stack is Empty")
        return el
        
    }
    peep():T|null{
        if(!this.isEmpty()) return this.items[this.size()-1]
        return null
    }
    isEmpty():boolean{
        return this.items.length==0;
    }
    size():number{
        return this.items.length;
    }

    toString():string{
        return this.items.toString()
    }
}

const s=new Stack<number>(3)
s.push(5)
s.push(6)
s.push(9)
try{
s.push(7)
}catch(e){
    
    if(e instanceof Error){
        console.log(e.toString())
    }
}
console.log(s.pop())
console.log(s.pop())
console.log(s.pop())
console.log(s.pop())
console.log(s.toString())
