let id_1 = 5; // intellij does this automatically, but it is not allowed
let id_2number = 10; // actual way of writing var along with its type

let ids = [1, 2, 3, 4];
// let ids_demo : string[] = [1, 2, 3]; // shows error

let x:any = "a";
x = 2; // works for any data type

const concatenateValue = (a:string, b:string):string => {
    return a + b;
};

console.log(concatenateValue("2", "3"));
console.log(concatenateValue("bhaskar ", "govil"));

interface UserInterface {
    id:number,
    name:string,
    greet(message:string):void // a function being declared in the interface
}

const User:UserInterface = { // we create custom data types using interface
    id: 2,
    name: "bhaskar",
    greet(message) {
        console.log(message)
    }
}
// we can add a '?' sign after the property of the object like age?:number. this means that this property may not exist
console.log(User.id)
User.greet("hello world")

// there can be multiple data types for the variable
const printId = (id:string | number) => {
    console.log("ID: " + id);
}

type IDType = string | number; // creating type alias

// combining 2 data types together
interface BusinessEntity {
    companyName:string,
    creditScore:number
}

interface UserIdentity {
    username:string,
    email:string
}

type Employee = UserIdentity & BusinessEntity

const signContract = (employee : Employee) => {
    console.log("employee name: " + employee.username)
}

const pedro:Employee = {
    companyName:"ABC",
    username:"pedro",
    email:"pedro@abc.com",
    creditScore:20
}

signContract(pedro)

printId("123")
printId(12)

// creating enums
enum LoginError {
    Unauthorized = "authorized",
    NoUser = "nouser",
    WrongCredentials = "wrongcredentials"
}

const printErrorOnMsg = (error:LoginError) => {
    if(error == LoginError.Unauthorized) {
        console.log(LoginError.Unauthorized);
    }
    else if(error == LoginError.NoUser) {
        console.log("no user found")
    }
    else if(error == LoginError.WrongCredentials) {
        console.log("incorrect credentials")
    }
}

printErrorOnMsg(LoginError.NoUser); // the enum's function is passed as a argument to the function which performs the tasks and accordingly logs on the console

// creating a template for various data types
class StorageContainer<T> {
    private contents:T[];

    constructor() {
        this.contents = [];
    }

    addItem(item:T) {
        this.contents.push(item);
    }

    getItem(idx:number) {
        return this.contents[idx]
    }
}

const intContainer = new StorageContainer<number>;
intContainer.addItem(1200);
console.log(intContainer.getItem(0))

const usernameContainer = new StorageContainer<string>
usernameContainer.addItem("bhaskar")
usernameContainer.addItem("abc")

console.log(usernameContainer.getItem(0))
console.log(usernameContainer.getItem(2))

interface EmployeeInterface {
    readonly employeeId:number
    startDate:Date
    name:string
    dept:string
}

const employee2:EmployeeInterface = {
    employeeId:123,
    startDate: new Date(),
    name: "bhaskar",
    dept: "software engg"
}

console.log(employee2.employeeId)

// employee2.employeeId = 123; -> shows error