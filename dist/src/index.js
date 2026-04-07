"use strict";
// // inferrance
// let age=19
// console.log(age)
Object.defineProperty(exports, "__esModule", { value: true });
// // anotation
// let name: string = "Kumkum";
// console.log(name);
// // interfaces
// interface User{
//     name:string,
//     age:number
// }
// const user1:User={
//     name:'kumkum',
//     age:21
// }
// console.log(user1)
// // types
// type Student={
//     name:string,
//     age:number
// }
// const student1:Student={
//     name:"kumkum",
//     age:21
// }
// console.log(student1)
// // union
// type res= 'pending'|'success'|'error'
// let response:res='pending'
// let nums=[20,11,31,5]
// let currentNum
// for(let num of nums){
//     if(num===5){
//         currentNum=num
//         break
//     }
// }
// console.log(currentNum)
// // intersection
// type A={name:string}
// type b={age:number}
// type person=A & b
// const p:person={name:'kumkum',age:21}
// // type narrowing
// function getCar(kind: string | number){
// if(typeof kind === "string"){
//     return `car model ${kind}`;
// }
// return `car number ${kind}`}
// class Model{
//     book(){
//         return `Car model`
//     }
// }
// class Price{
//     book(){
//         return `car price`
//     }
// }
// function buy(car:Model|Price){
//     if(car instanceof Model){
//         return car.book()
//     }
// }
// type carorder={
//     model:string,
//     quantity:number
// }
// function isOrdered(obj:any):obj is carorder{
//     return (typeof obj==='object' && obj!==null && typeof obj==='string' && typeof obj==='number')
// }
// function buyCar(item:carorder){
//     if(isOrdered(item)){
//         return `buying car of ${item.model} and quantity ${item.quantity}`
//     }
// }
// type masalaChai= {type:'masala',spicelevel:number}
// type gingerChai= {type:'ginger',amount:number}
// type chai = masalaChai| gingerChai
// function makeChai(order:chai){
//     switch(order.type){
//         case "masala":
//             return `masala chai`
//         break;
//         case "ginger":
//             return `ginger chai`
//             break
//     }
// }
// type assertion
// let res: unknown = "hello";
// let resLength = (res as string).length;
// type Book = {
//   name: string;
//   price: number;
// };
// let bookObj = '{"name":"one book","price":"3000"}';
// let bookParsedObj = JSON.parse(bookObj) as Book;
// console.log(bookParsedObj);
// any
// let value: any;
// value = "box";
// value = 1.5;
// value = [1, 2, 3];
// console.log(value.toUpperCase());
// unknown
// let newValue: unknown;
// newValue = "chai";
// newValue = [1, 2, 3];
// newValue = 1.4;
// if (typeof newValue === "string") {
//   console.log(newValue.toUpperCase());
// }
// const data: unknown = "buy now";
// const strdata: string = data as string;
// console.log(strdata);
// never
// type roles = "admin" | "user";
// function onRole(role: roles): void {
//   if (role === "admin") {
//     console.log("admin page");
//     return;
//   }
//   if (role === "user") {
//     console.log("user page");
//     return;
//   }
//   role;
// }
// partial
// type car={
//     name:string
//     price:number
//     available:boolean
// }
// const buyCar= (buycars:Partial<car>)=>{
//     console.log('updating changes',buycars)
// }
// buyCar({price:200000})
// pick
// type car={
//     name:string
//     price:number
//     available:boolean
// }
// type carInfo=Pick<car,"name"|"price">
// const buyCar:carInfo={
//     name:"car name",
//     price:400000
// }
// console.log(buyCar)
//omit
// type car={
//     name:string
//     price:number
//     available:boolean
// }
// type privateInfo=Omit<car,"available">
// function
// function carPrice():number{
//     return 400000
// }
// function logout(): void{
//     console.log("logout successfully")
// }
// function carModel(model:string){
//     if(!model) return null
//     return model
// }
// function creatChai(order:{
//     type:string,
//     sugar:number,
//     size:'small'|'large'
// }):number{
//     return 5
// }
// const icecream: string[] = ["chocolate", "vanilla"];
// const price: number[] = [10, 30, 45];
// type chocolate = {
//   name: string;
//   price: number;
// };
// const order: chocolate[] = [
//   {
//     name: "kitkat",
//     price: 10,
//   },
//   { name: "crispello", price: 10 },
// ];
// tuples
// let chaiTuple:[string,number]
// chaiTuple=["kadak",20]
// const user:[name:string,age:number]=["kumkum",21]
// console.log(user)
//enums
// enum CupSize{
//     SMALL,MEDIUM,LARGE
// }
// const size=CupSize.SMALL
// enum ChaiType{
//     MASALA="masala",
//     GINGER='ginger'
// }
// function makeChai(type:ChaiType){
//     console.log(`making ${type}`)
// }
// makeChai(ChaiType.GINGER)
// interface
// interface chai{
//     flavor:string,
//     price:number
// }
// const masala:chai={
//     flavor:"masala",
//     price:30
// }
// interface calculator{
//     (price:number):number
// }
// const add:calculator=(p)=> p+5
// console.log(add(31))
// generics
// function WrapInArray<T>(item:T):T[]{
//     return [item]
// }
// console.log(WrapInArray("kumkum"))
// console.log(WrapInArray(31))
// console.log(WrapInArray({count:5}))
// interface Box<T>{
//     content:T
// }
// const numberBox:Box<number>={content:10}
//# sourceMappingURL=index.js.map