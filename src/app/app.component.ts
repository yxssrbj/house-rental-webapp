import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { Property } from './property';
import { PropertyService } from './property.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  public properties: Array<Property> = new Array<Property>();

  constructor(private propertyService : PropertyService){}

  ngOnInit(): void {
      this.getAllProperties();
      console.log(this.properties)
  }

  public getAllProperties(): void {
    this.propertyService.getAllProperties().subscribe(
      (reponse : Array<Property>) => {
        this.properties = reponse;
      },
      (error : HttpErrorResponse) =>{
        alert(error.message)
      }
    )
  }

}
