function formatValue(value:(number | string | boolean)):(number | string | boolean){
    if(typeof value==="string"){
        return value.toUpperCase();
    }

    else if(typeof value==="number"){
        return value*10;

    }

    else {
        return !value;
    }
}







function getLength(value:(string | any[])):number{
    
    return value.length
}





class Person{
    name:string;
    age:number;

    constructor (name:string,age:number){
        this.name=name;
        this.age=age;
    }


    getDetails(): string {
        return `'Name: ${this.name}, Age: ${this.age}'`;

    }

}



type Items={
    title:string;
    rating:number
}

function filterByRating(items:Items[]):Items[]{
    return items.filter(item=>item.rating>=4);
}




type Users={
    id:number;
    name:string;
    email:string;
    isActive:boolean;
}

function filterActiveUsers(users:Users[]):Users[]{

    return users.filter(user=>(user.isActive===true));
}






interface Book{

    title:string;
    author:string;
    publishedYear:number
    isAvailable:boolean;

}

function printBookDetails(book:Book):void{

    console.log(`Title: ${book.title}, Author: ${book.author}, Published: ${book.publishedYear}, Available: ${book.isAvailable?"Yes":"No"}`)
}





function getUniqueValues(arr1: (string | number)[], arr2: (string | number)[]): (string | number)[] {
    const result: (string | number)[] = [];

    function resultArray(item: string | number) {
        for (const r of result) {
            if (r === item) return;
        }
        result.push(item);
    }

    for (const item of [...arr1, ...arr2]) {
        resultArray(item);
    }

    return result;
}








type Product = {
    name: string;
    price: number;
    quantity: number;
    discount?: number;
}

function calculateTotalPrice(products: Product[]): number {
    let total = 0;

    for (const product of products) {
        let productTotal = product.price * product.quantity;

        
       if(product.discount){
         productTotal -= productTotal * (product.discount / 100);

       }
        

        total += productTotal;
    }

    return total;
}

