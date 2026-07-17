import { Property } from "./property";

export interface User{
    id: number;
    firstname: string;
    lastname: string;
    email: string;
    username: string;
    password: string,
    imageurl:string;
    phone: string;
    propertyList:Array<Property>

}